import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";

export const ThreeDProductCard = ({ product }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <motion.div
      className="relative bg-purple-600/40 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 hover:border-purple-800/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20 h-full overflow-hidden "
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >

      {/*3D Model */}
      <model-viewer
        src={product.modelUrl}
        alt={product.name}
        camera-controls
        auto-rotate
        rotation-per-second="30deg"
        shadow-intensity="2"
        style={{
                width: "100%",
                height: "90%",
                background: "transparent",
                }}
      ></model-viewer>     

      {/* "Tap for Details" */}
      {!showDetails && (
        <motion.div
          className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white/80 text-sm bg-purple-600/50 px-4 py-2 rounded-full cursor-pointer"
          whileHover={{ scale: 1.05 }}
          onClick={() => setShowDetails(true)}
        >
          Tap for details
        </motion.div>
      )}

      {/* Overlay Details */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            className="absolute inset-0 bg-slate-900/90 flex flex-col justify-center items-center text-center text-white p-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.4 }}
          >
            <motion.h3 className="text-xl font-semibold mb-2">
              {product.name}
            </motion.h3>
            <motion.p className="text-sm text-gray-300 mb-4">
              {product.description}
            </motion.p>

              {/* Animated rating */}
              <div className="flex items-center gap-1 mb-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        delay: i * 0.1,
                        duration: 0.3,
                        type: "spring",
                        stiffness: 250,
                      }}
                    >
                      <Star
                        className="w-4 h-4 star-animate"
                        strokeWidth={1.5}
                        stroke={i < product.rating ? "#facc15" : "#d1d5db"}
                        fill={i < product.rating ? "#facc15" : "none"}
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    </motion.div>
                  ))}
                </div>
                <span className="text-xs text-gray-500">({product.reviews})</span>
              </div>

            <motion.span className="text-lg font-bold mb-4">
              ${product.price}
            </motion.span>

            <motion.button
              className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition"
              whileTap={{ scale: 0.95 }}
            >
              Add to Cart
            </motion.button>

            <motion.button
              className="mt-4 text-sm text-gray-400 hover:text-white"
              onClick={() => setShowDetails(false)}
            >
              Close
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

