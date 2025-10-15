import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star } from "lucide-react";

// Card 1: 3D Rotatable Shoe Card
export function RotatableShoeCard({ product }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [selectedColor, setSelectedColor] = useState(0);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div className="h-[400px]">
      <div className="perspective-1000 h-full">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative bg-gradient-to-br from-gray-100 to-gray-50 rounded-2xl p-6 h-full transition-transform duration-200 ease-out overflow-visible"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Content Left */}
          <div className="relative z-30 h-full flex flex-col justify-between" style={{ transform: 'translateZ(30px)' }}>
            <div>
              <motion.h3 
                className="text-xl font-black text-gray-900 mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {product.name}
              </motion.h3>
              <motion.p 
                className="text-xs text-gray-600 mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                {product.description}
              </motion.p>

              {/* ⭐ Dynamic Rating + Reviews */}
                <div className="flex items-center gap-1 mb-4">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        stroke={i < product.rating ? "#facc15" : "#d1d5db"}
                        fill={i < product.rating ? "#facc15" : "none"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
                </div>

              <div className="space-y-3 mt-4 mb-4">
                {product.colors?.map((color, i) => (
                  <motion.div
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    className={`w-5 h-5 rounded-full border-2 cursor-pointer transition ${selectedColor === i ? 'border-gray-900 scale-110' : 'border-gray-300'}`}
                    style={{ backgroundColor: color }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <motion.span 
                className="text-xl font-black text-gray-900 block"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                ${product.price}
              </motion.span>
              <motion.button 
                className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-bold text-sm hover:from-purple-600 hover:to-blue-600 transition"
                animate={{ x: [0, -8, 8, -8, 8, 0] }}
                transition={{
                  duration: 0.4,
                  repeat: Infinity,
                  repeatDelay: 2, 
                  ease: "easeInOut",
                }} 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Add to Bag
              </motion.button>
            </div>
          </div>

          {/* Floating Image Right */}
          <div 
            className="absolute -right-16 top-1/2 -translate-y-1/2 w-80 h-70"
            style={{ transform: 'translateZ(60px)' }}
          >
            <motion.img 
              key={selectedColor}
              src={product.images?.[selectedColor] || product.image}
              alt={product.name}
              className="w-full h-full object-contain drop-shadow-2xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2 }}
            />
          </div>
        </div>
      </div>
      <p className="text-center text-gray-500 text-xs mt-3">Move cursor/tap edges to rotate view. Click colors to change.</p>
    </div>
  );
}

//Card 2: Particle Animation Card
export function ParticleAnimationCard({ product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  const containerRef = useRef(null);
  const cartRef = useRef(null);
  const buttonRef = useRef(null);

  // current on-screen particles (each particle describes its start/top and animation deltas)
  const [particles, setParticles] = useState([]);

  const PARTICLE_COUNT = 6;
  const DURATION = 1.0; // seconds per particle flight

  const handleAddToCart = () => {
    setCartCount((c) => c + 1);
    launchParticles(PARTICLE_COUNT);
  };

  function launchParticles(count = 6) {
    if (!containerRef.current || !cartRef.current || !buttonRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const buttonRect = buttonRef.current.getBoundingClientRect();
    const cartRect = cartRef.current.getBoundingClientRect();

    const startX = buttonRect.left + buttonRect.width / 2 - containerRect.left;
    const startY = buttonRect.top + buttonRect.height / 2 - containerRect.top;
    const endX = cartRect.left + cartRect.width / 2 - containerRect.left;
    const endY = cartRect.top + cartRect.height / 2 - containerRect.top;

    const particleSize = 12; // pixels (w-3 h-3 ≈ 12px)

    const newParticles = Array.from({ length: count }).map((_, i) => {
      const delay = i * 0.08; // stagger
      const deltaX = endX - startX;
      const deltaY = endY - startY;

      // mid control point creates an arc: randomize for variety
      const midX = deltaX / 2 + (Math.random() - 0.5) * 80;
      const midY = -80 - Math.random() * 40; // upward arc (negative Y)

      return {
        id: Date.now() + "-" + i + "-" + Math.random().toString(36).slice(2, 6),
        left: startX - particleSize / 2,
        top: startY - particleSize / 2,
        midX,
        midY,
        deltaX,
        deltaY,
        delay,
      };
    });

    setParticles(newParticles);

    // cleanup after animations finish
    const totalMs = (DURATION + (count - 1) * 0.08) * 1000 + 300;
    setTimeout(() => setParticles([]), totalMs);
  }

  return (
    <div className="h-[400px] relative" ref={containerRef}>
      <div className="relative bg-white rounded-2xl p-6 h-full overflow-visible flex flex-col">
        {/* Particle Layer (absolute above everything) */}
        <div className="absolute inset-0 pointer-events-none z-20">
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="absolute w-3 h-3 bg-red-500 rounded-full shadow-md"
              style={{ left: p.left, top: p.top }}
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{
                x: [0, p.midX, p.deltaX],
                y: [0, p.midY, p.deltaY],
                opacity: [0, 1, 1, 0],
                scale: [0.2, 1, 1, 0.6],
              }}
              transition={{
                duration: DURATION,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Upper Half: Image (50% of card) */}
        <div className="flex-shrink-0 h-1/2 flex items-center justify-center mb-2 overflow-hidden">
          <motion.img
            key={selectedColor}
            src={product.images?.[selectedColor] || product.image}
            alt={product.name}
            className="w-full h-full object-contain"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Lower Half: Content (50% of card) */}
        <div className="flex-grow flex flex-col justify-between overflow-hidden">
          <motion.h3
            className="text-sm font-black text-gray-900 text-left"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {product.name}
          </motion.h3>

          <motion.span
            className="text-base font-black text-gray-900 text-left"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            ${product.price}
          </motion.span>

          {/* ⭐ Dynamic Rating + Reviews */}
                <div className="flex items-center gap-1 mb-1">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        stroke={i < product.rating ? "#facc15" : "#d1d5db"}
                        fill={i < product.rating ? "#facc15" : "none"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
                </div>

          <motion.p
            className="text-xs text-gray-600 text-left line-clamp-2 mb-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {product.description}
          </motion.p>

          {/* Color Picker */}
          <div className="flex gap-2">
            {product.colors?.map((color, i) => (
              <motion.div
                key={i}
                onClick={() => setSelectedColor(i)}
                className={`w-4 h-4 rounded-full border-2 cursor-pointer transition ${
                  selectedColor === i ? "border-gray-900" : "border-gray-300"
                }`}
                style={{ backgroundColor: color }}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          {/* Bottom: Cart Left + Button Right */}
          <div className="flex items-center justify-between gap-3 pt-2">
            {/* Cart Icon Left with badge */}
            <motion.div
              ref={cartRef}
              className="text-2xl flex-shrink-0 relative"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{
                duration: 0.5,
                times: [0, 0.5, 1],
                repeat: Infinity,
                repeatDelay: 2,
              }}
            >
              <ShoppingCart className="text-gray-900" />

              {/* Cart Count Badge */}           
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.div>

            {/* Add to Cart Button */}
            <motion.button
              ref={buttonRef}
              onClick={handleAddToCart}
              className="px-5 py-1.5 mr-1 bg-gray-900 text-white rounded-lg font-bold text-xs hover:bg-gray-800 transition flex-shrink-0"
              animate={{ x: [0, -8, 8, -8, 8, 0] }}
              transition={{
                duration: 0.4,
                repeat: Infinity,
                repeatDelay: 2, 
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-500 text-xs mt-3">Particles flow from button to cart when clicked. Click colors to change.</p>
    </div>
  );
}

// Card 3: Bouncing Ball Sports Card
export function BouncingBallCard({ product }) {
  const [showPrice, setShowPrice] = useState(false);
  const [cardWiggle, setCardWiggle] = useState(false);
  const [buttonWiggle, setButtonWiggle] = useState(false);

  const handleCardClick = () => {
    if (!showPrice) {
      setShowPrice(true);
      setCardWiggle(true);
      setTimeout(() => {
        setCardWiggle(false);
        setButtonWiggle(true);
        setTimeout(() => setButtonWiggle(false), 400);
      }, 400);
    } else {
      setShowPrice(false);
    }
  };

  return (
    <motion.div
      className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl h-[400px] overflow-hidden cursor-pointer"
      onClick={handleCardClick}
      animate={
        cardWiggle ? { x: [0, -10, 10, -6, 6, -3, 3, 0] } : { x: 0 }
      }
      transition={{ duration: 0.4 }}
    >
      {/* --- Title + Description (Top Left) --- */}
      <div className="absolute top-6 left-6 w-full">
        <motion.h3
          className="text-lg font-black text-white mb-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {product.name}
        </motion.h3>
        <motion.p
          className="text-xs text-blue-100"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          {product.description}

          {/* ⭐ Dynamic Rating + Reviews */}
                <div className="flex items-center gap-1 mb-4 mt-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        stroke={i < product.rating ? "#facc15" : "#d1d5db"}
                        fill={i < product.rating ? "#facc15" : "none"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-300 ml-1">({product.reviews})</span>
                </div>               
        </motion.p>
      </div>

      {/* --- Image (Big and Centered Always) --- */}
      <motion.div
        className="absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
        animate={
          showPrice
            ? { scale: 0.9, y: -32 }
            : { scale: 1.0, y: [0, -10, 0] }
        }
        transition={{
          y: showPrice
            ? { duration: 0.3 }
            : { duration: 2, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 0.4, ease: "easeInOut" },
        }}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          className={`object-contain drop-shadow-2xl transition-all duration-500 ${
            showPrice ? "w-[200px] h-[200px]" : "w-[250px] h-[250px]"
          }`}
        />
      </motion.div>

      {/* --- Tap to See Price --- */}
      {!showPrice && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm"
        >
          Tap to see price
        </motion.div>
      )}

      {/* --- Price + Add to Cart --- */}
      {showPrice && (
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xl font-black block mb-2">
            ${product.price}
          </span>
          <motion.button
            className="px-6 py-2 bg-white text-blue-600 rounded-full font-bold text-sm hover:bg-blue-50 transition"
            animate={
              buttonWiggle
                ? { x: [0, -10, 10, -6, 6, -3, 3, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Add to Cart
          </motion.button>
        </motion.div>
      )}
    </motion.div>    
  );
}

// Card 4: Gradient Shift Jewelry Card
export function MinimizeMaximizeCard({ product }) {
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className="h-[400px]">
      <div className="relative bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 h-full overflow-hidden cursor-pointer"
        onClick={() => setIsMinimized(!isMinimized)}
      >
        <motion.div
          className="absolute"
          animate={isMinimized ? {
            right: 16,
            bottom: 16,
            top: 'auto',
            left: 'auto',
            width: 150,
            height: 150
          } : {
            top: '50%',
            left: '50%',
            x: '-50%',
            y: '-50%',
            width: 200,
            height: 200
          }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
          <img 
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain drop-shadow-1xl"
          />
        </motion.div>

        <motion.div
          className="relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isMinimized ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isMinimized && (
            <div className="space-y-2">
              <motion.h3 
                className="text-xl font-black text-gray-900"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {product.name}
              </motion.h3>
              <motion.p 
                className="text-sm text-gray-600"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {product.description}
              </motion.p>

           {/* ⭐ Dynamic Rating + Reviews */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        stroke={i < product.rating ? "#facc15" : "#d1d5db"}
                        fill={i < product.rating ? "#facc15" : "none"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
                </div>

              <motion.div
                className="space-y-2"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <span className="text-2xl font-black text-purple-600 block">${product.price}</span>
                <motion.button 
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold text-sm hover:from-purple-700 hover:to-pink-700 transition"
                  animate={{ x: [0, -8, 8, -8, 8, 0] }}
                  transition={{
                    duration: 0.4,
                    repeat: Infinity,
                    repeatDelay: 2, 
                    ease: "easeInOut",
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Shop Now
                </motion.button>
              </motion.div>
            </div>
          )}
        </motion.div>

        {!isMinimized && (
          <motion.div 
            className="absolute bottom-6 left-6 right-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-gray-600 text-sm font-medium">Tap to see details</p>
          </motion.div>
        )}
      </div>
      <p className="text-center text-gray-500 text-xs mt-3">Click image to toggle between full view and details.</p>
    </div>
  );
}

export function FlipCard({ product }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="h-[400px]">
      <div 
        className="flip-card-container h-full perspective-1000 cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div 
          className={`flip-card-inner relative w-full h-full transition-transform duration-700`}
          style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)' }}
        >
          {/* Front - Image Only */}
          <div className="flip-card-face front absolute inset-0 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl p-6 flex items-center justify-center">
            <img 
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Back - Details with Slide Up Animation */}
          <div className="flip-card-face back absolute inset-0 bg-gradient-to-br from-orange-500 to-pink-500 rounded-2xl p-6 text-white overflow-hidden">
            <div className="h-full flex flex-col justify-end">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={isFlipped ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-2"
              >
                <h3 className="text-2xl font-black">{product.name}</h3>
                <p className="text-sm leading-relaxed">{product.description}</p>

              {/* ⭐ Dynamic Rating + Reviews */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        stroke={i < product.rating ? "#facc15" : "#d1d5db"}
                        fill={i < product.rating ? "#facc15" : "none"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-300 ml-1">({product.reviews})</span>
                </div>

                <div className="pt-2 space-y-2">
                  <span className="text-3xl font-black block">${product.price}</span>
                  <motion.button 
                    className="w-full px-4 py-2 bg-white text-orange-500 rounded-full font-bold hover:bg-orange-50 transition"
                    animate={{ x: [0, -8, 8, -8, 8, 0] }}
                    transition={{
                      duration: 0.4,
                      repeat: Infinity,
                      repeatDelay: 2, 
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <p className="text-center text-gray-500 text-xs mt-3">Click card to flip and reveal product details.</p>

      <style>{`
        .flip-card-inner {
          transform-style: preserve-3d;
        }
        .flip-card-face {
          backface-visibility: hidden;
        }
        .back {
          transform: rotateY(180deg);
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
}

// Card 6: Pulse Glow Card (electronics)
export function MorphingShapeCard({ product }) {
  const [isMorphed, setIsMorphed] = useState(false);

  return (
    <div className="h-[400px]">
      <div 
        className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl h-full overflow-hidden cursor-pointer"
        onMouseEnter={() => setIsMorphed(true)}
        onMouseLeave={() => setIsMorphed(false)}
        onTap={() => setIsMorphed(true)}
        onTouchEnd={() => setIsMorphed(false)}
      >
        {/* Animated background shapes */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20"
          animate={{
            scale: isMorphed ? 1.2 : 1,
            rotate: isMorphed ? 360 : 0
          }}
          transition={{ duration: 0.8 }}
        />
        
        <div className="relative z-10 p-6 h-full flex flex-col text-white">

          {/* UPPER HALF (Image only) */}
          <motion.div
            className="h-1/2 flex items-center justify-center"
            animate={{ scale: isMorphed ? 1.05 : 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.img 
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain drop-shadow-2xl"
              animate={{ 
                y: isMorphed ? -10 : 0,
                scale: isMorphed ? 1.1 : 1
              }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>

          {/* LOWER HALF (Text, rating, button) */}
          <motion.div
            className="h-1/2 flex flex-col justify-between"
            animate={{ y: isMorphed ? -5 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <motion.h3 
                className="text-lg font-black mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {product.name}
              </motion.h3>

              <motion.p 
                className="text-xs text-gray-300 mb-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                {product.description}
              </motion.p>

              {/* ⭐ Dynamic Rating + Reviews */}
                <div className="flex items-center gap-1 mb-4">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        stroke={i < product.rating ? "#facc15" : "#d1d5db"}
                        fill={i < product.rating ? "#facc15" : "none"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
                </div>
            </div>

            <div className="space-y-2">
              <span className="text-2xl font-black text-cyan-400 block">${product.price}</span>
              <motion.button 
                className="w-full px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-bold text-sm hover:from-cyan-600 hover:to-blue-600 transition"
                animate={{ x: [0, -8, 8, -8, 8, 0] }}
                transition={{
                  duration: 0.4,
                  repeat: Infinity,
                  repeatDelay: 3, 
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Buy Now
              </motion.button>
            </div>
          </motion.div>

        </div>
      </div>
      <p className="text-center text-gray-500 text-xs mt-3">Hover/tap to see morphing background animation.</p>
    </div>
  );
}
