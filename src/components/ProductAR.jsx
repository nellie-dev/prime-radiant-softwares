import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, TransformControls, Html } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';
import { useGesture } from '@use-gesture/react';
import * as THREE from 'three';
import gsap from 'gsap';

function useWindowSize() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}

function Product({ url }, ref) {
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('/draco/');
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.setDRACOLoader(dracoLoader);
  });
  return <primitive object={gltf.scene} ref={ref} />;
}

const ForwardedProduct = React.forwardRef(Product);

function AnimatedProduct({ url, bind }) {
  const localRef = useRef();
  const scaleTarget = new THREE.Vector3(1, 1, 1);

  // Animate on mount
  useEffect(() => {
    if (!localRef.current) return;
    gsap.fromTo(localRef.current.scale,
      { x: 0, y: 0, z: 0 },
      { x: 1, y: 1, z: 1, duration: 0.5, ease: 'power2.out' }
    );
  }, []);

  useFrame(() => {
    if (!localRef.current) return;
    localRef.current.scale.lerp(scaleTarget, 0.1);
  });

  return <ForwardedProduct ref={localRef} url={url} {...bind} />;
}

export default function ProductAR({ products, maxProducts = 5 }) {
  const [placedProducts, setPlacedProducts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [arSupported, setArSupported] = useState(true);
  const [showMessage, setShowMessage] = useState(false);
  const [cart, setCart] = useState([]); 
  const [toasts, setToasts] = useState([]);

  const width = useWindowSize();

  // ✅ Check AR support once
  useEffect(() => {
    if (navigator.xr) {
      navigator.xr.isSessionSupported('immersive-ar')
        .then((supported) => {
          setArSupported(supported);
          if (!supported) {
            setShowMessage(true);
            setTimeout(() => setShowMessage(false), 5000);
          }
        })
        .catch(() => {
          setArSupported(false);
          setShowMessage(true);
          setTimeout(() => setShowMessage(false), 5000);
        });
    } else {
      setArSupported(false);
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 5000);
    }
  }, []);

  const showToast = (message, type = 'info') => {
  const id = Date.now();
  setToasts(prev => [...prev, { id, message, type }]);
  setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 2500);
};

  const addToCart = (product) => {
  const exists = cart.some(item => item.id === product.id);
  if (!exists) {
    setCart(prev => [...prev, product]);
    showToast(`${product.name} added to cart!`, 'success');
  } else {
    showToast(`${product.name} is already in your cart`, 'info');
  }
};

  // Add product instance
  const addProduct = (product) => {
    if (placedProducts.length >= maxProducts) return;
    setPlacedProducts([
      ...placedProducts,
      {
        id: `${product.id}-${Date.now()}`,
        model: product.model,
        name: product.name,
        thumbnail: product.thumbnail,
        snapTo: product.snapTo || 'floor',
      },
    ]);
  };

  const removeProduct = (id) =>
    setPlacedProducts(placedProducts.filter((p) => p.id !== id));

  const detectSurfaceUnderModel = (ref, surfaces) => {
    if (!ref.current || !surfaces?.length) return 'floor';
    const modelY = ref.current.position.y;
    const closest = surfaces.reduce((a, b) =>
      Math.abs(a.y - modelY) < Math.abs(b.y - modelY) ? a : b
    );
    return closest.type;
  };

  const bindGestures = (ref, product, detectedSurfaces) =>
    useGesture({
      onDrag: ({ offset: [x, y] }) => {
        if (!ref.current) return;
        ref.current.position.x = x / 100;
        ref.current.position.z = y / 100;

        if (arSupported) {
          if (product.snapTo === 'floor') ref.current.position.y = 0;
          else if (product.snapTo === 'table') ref.current.position.y = 1;
          else if (product.snapTo === 'auto') {
            const surface = detectSurfaceUnderModel(ref, detectedSurfaces);
            gsap.to(ref.current.position, {
              y: surface === 'table' ? 1 : 0,
              duration: 0.3,
              ease: 'power2.out',
            });
          }
        } else {
          gsap.to(ref.current.position, {
            y: 0.5,
            duration: 0.3,
            ease: 'power2.out',
          });
        }
      },
      onPinch: ({ offset: [d] }) => {
        if (!ref.current) return;
        let scale = 1 + d / 200;
        scale = THREE.MathUtils.clamp(scale, 0.5, 2);
        ref.current.scale.setScalar(scale);
      },
      onRotate: ({ offset: [r] }) => {
        if (!ref.current) return;
        ref.current.rotation.y = r / 50;
      },
      onClick: () => setSelectedId(product.id),
    });

  return (
    <div style={{ width: '100%', height: '80vh', position: 'relative' }}>
      <Canvas shadows camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <directionalLight castShadow position={[10, 10, 10]} intensity={1.2} />

        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[50, 50]} />
          <shadowMaterial opacity={0.25} />
        </mesh>

        {placedProducts.map((p) => {
          const ref = React.createRef();
          const bind = bindGestures(ref, p);
          return (
            <Suspense fallback={<Html>Loading...</Html>} key={p.id}>
              <TransformControls
                mode="translate"
                onMouseDown={() => setSelectedId(p.id)}
              >
                <AnimatedProduct ref={ref} url={p.model} {...bind} />
                {selectedId === p.id && (
                  <Html position={[0, 1.5, 0]}>
                    <div
                      style={{
                        background: 'white',
                        padding: '4px',
                        borderRadius: '4px',
                      }}
                    >
                      <strong>{p.name}</strong>
                      <br />
                      <button onClick={() => removeProduct(p.id)}>Remove</button>
                    </div>
                  </Html>
                )}
              </TransformControls>
            </Suspense>
          );
        })}
        <OrbitControls makeDefault />
      </Canvas>

    <div
    style={{
        display: 'flex',
        gap: '12px',
        overflowX: 'auto',
        marginTop: '10px',
        paddingBottom: '6px',
    }}
    >
    {products.map((p) => (
        <div
        key={p.id}
        style={{
            display: 'flex',
            flexDirection: width < 600 ? "row" : "column",
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: '90px',
            gap: window.innerWidth < 600 ? '10px' : '6px',
            background: window.innerWidth < 600 ? 'rgba(255,255,255,0.1)' : 'transparent',
            padding: window.innerWidth < 600 ? '4px 8px' : '0',
            borderRadius: '8px',
        }}
        >
        <img
            src={p.thumbnail}
            alt={p.name}
            style={{
            width: window.innerWidth < 600 ? '60px' : '80px',
            height: window.innerWidth < 600 ? '60px' : '80px',
            borderRadius: '8px',
            cursor: 'pointer',
            objectFit: 'cover',
            flexShrink: 0,
            }}
            onClick={() => addProduct(p)}
        />

       <button
        onClick={(e) => {
            gsap.to(e.target, {
            scale: 0.9,
            duration: 0.1,
            ease: "power1.out",
            yoyo: true,
            repeat: 1,
            onComplete: () => addToCart(p),
            });
        }}
        style={{
            background: '#0070f3',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontSize: window.innerWidth < 600 ? '0.7rem' : '0.75rem',
            padding: window.innerWidth < 600 ? '4px 6px' : '4px 8px',
            cursor: 'pointer',
            transition: 'background 0.2s ease',
            whiteSpace: 'nowrap',
        }}
        onMouseEnter={(e) => (e.target.style.background = '#005ad4')}
        onMouseLeave={(e) => (e.target.style.background = '#0070f3')}
        >
        Add to Cart
        </button>
        </div>
    ))}
    </div>

      {showMessage && (
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            background: 'rgba(0,0,0,0.75)',
            color: 'white',
            padding: '10px 14px',
            borderRadius: '8px',
            fontSize: '14px',
          }}
        >
          Manual placement mode activated — surface detection not supported.
        </div>
      )}
        <div
        style={{
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            zIndex: 9999,
        }}
        >
        {toasts.map((toast) => (
            <div
            key={toast.id}
            style={{
                background:
                toast.type === 'success'
                    ? 'rgba(0, 200, 100, 0.9)'
                    : toast.type === 'error'
                    ? 'rgba(220, 0, 0, 0.9)'
                    : 'rgba(255, 180, 0, 0.9)',
                color: 'white',
                padding: '10px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                animation: 'fadeInOut 2.5s ease forwards',
            }}
            >
            {toast.message}
            </div>
        ))}
        </div>
    </div>
  );
}

