import { useState, useRef, useEffect } from "react";
import { products } from "../data/products";
import ProductAR from "./ProductAR";
import { Star } from "lucide-react";
import gsap from "gsap";

export default function ProductGridAR() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const modalRef = useRef(null);
  const overlayRef = useRef(null);

  const handleSelectProduct = (product) => {
    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
    if (isIOS) {
      // Launch Quick Look for iOS
      window.location.href = product.usdz;
    } else {
      // Open WebXR / AR modal
      setSelectedProduct(product);
    }
  };

  // --- Animate modal open ---
  useEffect(() => {
    if (selectedProduct && modalRef.current && overlayRef.current) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 0.8, duration: 0.3, ease: "power2.out" }
      );
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [selectedProduct]);

  // --- Animate modal close ---
  const closeModal = () => {
    if (modalRef.current && overlayRef.current) {
      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.9,
        y: 30,
        duration: 0.3,
        ease: "power2.in",
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power1.inOut",
        onComplete: () => setSelectedProduct(null),
      });
    } else {
      setSelectedProduct(null);
    }
  };

  return (
    <div className="relative">
      {/* --- Product Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-slate-100 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col items-center"
          >
            {/* 3D model viewer */}
            <div className="w-full h-50">
              <model-viewer
                src={p.modelUrl}
                alt={p.name}
                camera-controls
                auto-rotate
                rotation-per-second="30deg"
                shadow-intensity="2"
                style={{
                  width: "100%",
                  height: "100%",
                  background: "transparent",
                }}
              ></model-viewer>
            </div>

            <h3 className="text-lg font-semibold">{p.name}</h3>
            <h3 className="text-xl font-black">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p.price)}</h3>
            <p className="text-center text-sm font-medium p-2 mx-3">{p.description}</p>

            {/* ⭐ Dynamic Rating + Reviews */}
            <div className="flex items-center gap-1 mb-4">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4"
                    strokeWidth={1.5}
                    stroke={i < p.rating ? "#facc15" : "#d1d5db"}
                    fill={i < p.rating ? "#facc15" : "none"}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-400 ml-1">({p.reviews})</span>
            </div>

            <button
              onClick={() => handleSelectProduct(p)}
              className="text-blue-600 hover:text-blue-800 font-medium mb-4"
            >
              Place in your room
            </button>
          </div>
        ))}
      </div>

      {/* --- AR Modal Overlay --- */}
      {selectedProduct && (
        <div
          ref={overlayRef}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        >
          <div
            ref={modalRef}
            className="relative w-[90%] h-[85vh] bg-black rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 bg-white text-black px-3 py-1 rounded hover:bg-gray-200 z-10"
            >
              ✕ Close
            </button>

            {/* Render AR scene */}
            <ProductAR products={[selectedProduct]} />
          </div>
        </div>
      )}
    </div>
  );
}

