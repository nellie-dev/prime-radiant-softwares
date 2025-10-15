import React, { useState, useEffect, useRef } from 'react';
import ProductAR from './ProductAR';
import { products } from '../data/products';

export default function ProductCarousel({ initialProductId }) {
  const [currentProduct, setCurrentProduct] = useState(
    products.find(p => p.id === initialProductId)
  );
  const [thumbnailList, setThumbnailList] = useState([]);
  const [activeCategory, setActiveCategory] = useState(currentProduct.category);
  const scrollRef = useRef();

  // Update thumbnails whenever current product or category changes
  useEffect(() => {
    if (!currentProduct) return;

    // 1. Show related products from same category
    const categoryProducts = products.filter(
      (p) => p.category === activeCategory
    );

    // 2. Merge current product + its related items if they exist in the category
    const relatedProducts = currentProduct.related
      .map((id) => products.find((p) => p.id === id))
      .filter((p) => p && p.category === activeCategory);

    // Final thumbnail list: current + related (no duplicates)
    const uniqueList = [
      currentProduct,
      ...relatedProducts.filter((p) => p.id !== currentProduct.id),
    ];

    setThumbnailList(uniqueList.length ? uniqueList : categoryProducts);
  }, [currentProduct, activeCategory]);

  // Change category
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    // Automatically select first product in new category
    const first = products.find((p) => p.category === category);
    if (first) setCurrentProduct(first);
  };

  // Extract unique categories for category buttons
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div>
      {/* Category buttons */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            style={{
              padding: '5px 10px',
              border: activeCategory === cat ? '2px solid #007bff' : '1px solid #ccc',
              borderRadius: '5px',
              cursor: 'pointer',
              background: 'white',
            }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* AR Viewer */}
    <ProductAR products={[currentProduct]} />

    {/* Thumbnail Bar with scroll arrows */}
    <div className="relative flex items-center mt-4">
    <button 
        className="absolute left-0 z-10 bg-white rounded-full p-2 shadow"
        onClick={() => scrollRef.current.scrollBy({ left: -100, behavior: 'smooth' })}
    >
        ◀
    </button>

    <div 
        className="flex gap-3 overflow-x-auto px-6"
        ref={scrollRef}
    >
        {thumbnailList.slice(0, 5).map((p) => (
        <img
            key={p.id}
            src={p.thumbnail}
            alt={p.name}
            className={`thumbnail w-20 h-20 object-cover rounded-lg cursor-pointer ${
            currentProduct.id === p.id ? 'border-green-500' : ''
        }`}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            onClick={() => setCurrentProduct(p)}
        />
        ))}
    </div>

    <button 
        className="absolute right-0 z-10 bg-white rounded-full p-2 shadow"
        onClick={() => scrollRef.current.scrollBy({ left: 100, behavior: 'smooth' })}
    >
        ▶
    </button>
    </div>
    </div>
  );
}
