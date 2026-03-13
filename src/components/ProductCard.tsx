import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Plus, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [imgSrc, setImgSrc] = useState(product.image);

  const handleImageError = () => {
    setImgSrc('https://images.unsplash.com/photo-1560393464-5c69a73c5770?auto=format&fit=crop&w=800&q=80');
  };

  const isOutOfStock = product.stockStatus === 'Out of Stock';

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-100">
        <Link to={`/product/${product.id}`}>
          <img 
            src={imgSrc} 
            alt={product.name}
            onError={handleImageError}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${isOutOfStock ? 'grayscale opacity-60' : ''}`}
            referrerPolicy="no-referrer"
          />
        </Link>
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
              New
            </span>
          )}
          {product.isBestseller && (
            <span className="px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
              Bestseller
            </span>
          )}
          {product.discountPercentage > 0 && (
            <span className="px-3 py-1 bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
              {product.discountPercentage}% OFF
            </span>
          )}
        </div>
        
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="bg-black/80 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              Out of Stock
            </span>
          </div>
        )}

        <button 
          disabled={isOutOfStock}
          onClick={() => addToCart(product)}
          className={`absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 
            ${isOutOfStock ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed' : 'bg-white text-black opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-black hover:text-white'}
          `}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
      <div className="mt-4 flex justify-between items-start">
        <div className="flex-1 min-w-0 pr-2">
          <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">{product.brand}</p>
          <Link to={`/product/${product.id}`} className="hover:underline block truncate">
            <h3 className="font-medium text-neutral-900">{product.name}</h3>
          </Link>
          <div className="mt-1 flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-200'}`} 
              />
            ))}
            <span className="text-[10px] font-bold ml-1 text-neutral-500">{product.rating.toFixed(1)}</span>
            <span className="text-[10px] text-neutral-400">({product.reviews})</span>
          </div>
        </div>
        <div className="text-right">
          <p className="font-bold text-neutral-900">${product.price.toFixed(2)}</p>
          {product.originalPrice > product.price && (
            <p className="text-xs text-neutral-400 line-through">${product.originalPrice.toFixed(2)}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
