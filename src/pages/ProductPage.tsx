import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Plus, ArrowLeft, ChevronRight, Shield, Truck, RotateCcw, Check, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('specs');
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  
  const product = useMemo(() => products.find(p => p.id === id), [id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 6);
  }, [product]);

  const handleRate = (rating: number) => {
    if (!product) return;
    setUserRating(rating);
    // Simulate updating the product rating
    const newTotalReviews = product.reviews + 1;
    const newRating = (product.rating * product.reviews + rating) / newTotalReviews;
    product.rating = newRating;
    product.reviews = newTotalReviews;
  };

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <button onClick={() => navigate('/')} className="mt-4 text-black underline">Go back home</button>
      </div>
    );
  }

  const isOutOfStock = product.stockStatus === 'Out of Stock';
  const allImages = [product.image, ...(product.images || [])];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-16"
    >
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-neutral-500">
        <Link to="/" className="hover:text-black">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to={`/category/${product.category.toLowerCase().replace(' ', '-')}`} className="hover:text-black">
          {product.category}
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-black font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="space-y-6">
          <motion.div 
            layoutId={`img-${product.id}`}
            className="aspect-square rounded-[40px] overflow-hidden bg-neutral-100 relative group"
          >
            <img 
              src={allImages[selectedImage]} 
              alt={product.name}
              onError={handleImageError}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            {isOutOfStock && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                <span className="bg-white text-black px-6 py-3 rounded-full font-bold uppercase tracking-widest text-sm">
                  Out of Stock
                </span>
              </div>
            )}
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {allImages.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-black' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img 
                  src={img} 
                  alt={`${product.name} ${idx}`} 
                  onError={handleImageError}
                  className="w-full h-full object-cover" 
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-2">{product.brand}</p>
            <h1 className="text-5xl font-bold tracking-tighter mb-4 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRate(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                  >
                    <Star 
                      className={`w-5 h-5 transition-colors ${
                        (hoverRating || userRating || product.rating) >= star 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-neutral-200'
                      }`} 
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm font-bold">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-neutral-300">|</span>
              <span className="text-sm text-neutral-500 font-medium">{product.reviews} Customer Reviews</span>
            </div>
          </div>

          <div className="mb-10">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="text-4xl font-bold">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-neutral-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="text-red-500 font-bold">{product.discountPercentage}% OFF</span>
                </>
              )}
            </div>
            <p className={`text-sm font-bold ${isOutOfStock ? 'text-red-500' : 'text-emerald-600'}`}>
              {isOutOfStock ? 'Currently unavailable' : 'In Stock - Ready to ship'}
            </p>
          </div>

          <p className="text-neutral-600 leading-relaxed mb-10 text-lg">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button 
              disabled={isOutOfStock}
              onClick={() => addToCart(product)}
              className={`flex-1 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all
                ${isOutOfStock ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed' : 'bg-black text-white hover:bg-neutral-800 hover:scale-[1.02] active:scale-[0.98]'}
              `}
            >
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
            <button 
              disabled={isOutOfStock}
              className={`flex-1 py-5 rounded-2xl font-bold transition-all
                ${isOutOfStock ? 'bg-neutral-50 text-neutral-300 cursor-not-allowed' : 'bg-neutral-100 text-black hover:bg-neutral-200'}
              `}
            >
              Buy Now
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-neutral-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center">
                <Truck className="w-5 h-5 text-neutral-600" />
              </div>
              <span className="text-xs font-bold text-neutral-500">Free Express Delivery</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center">
                <RotateCcw className="w-5 h-5 text-neutral-600" />
              </div>
              <span className="text-xs font-bold text-neutral-500">30-Day Easy Returns</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-neutral-600" />
              </div>
              <span className="text-xs font-bold text-neutral-500">2-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <section className="pt-20">
        <div className="flex gap-12 border-b border-neutral-100 mb-12">
          {['specs', 'features', 'reviews'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-6 text-sm font-bold uppercase tracking-widest relative transition-colors ${activeTab === tab ? 'text-black' : 'text-neutral-400 hover:text-black'}`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
              )}
            </button>
          ))}
        </div>

        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            {activeTab === 'specs' && (
              <motion.div 
                key="specs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-4"
              >
                {product.specifications.map((spec, i) => (
                  <div key={i} className="flex justify-between py-4 border-b border-neutral-50">
                    <span className="text-neutral-500 font-medium">{spec.label}</span>
                    <span className="font-bold">{spec.value}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'features' && (
              <motion.div 
                key="features"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-4 p-6 bg-neutral-50 rounded-3xl">
                    <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="font-medium text-neutral-700">{feature}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div 
                key="reviews"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                {product.reviewsList.map((review) => (
                  <div key={review.id} className="p-8 bg-neutral-50 rounded-[32px]">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-bold mb-1">{review.user}</p>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3 h-3 ${i < Math.floor(review.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-200'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs text-neutral-400 font-medium">{review.date}</span>
                    </div>
                    <p className="text-neutral-600 leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Related Products */}
      <section className="pt-20 border-t border-neutral-100">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold tracking-tighter">Related Products</h2>
            <p className="text-neutral-500 mt-2">Customers also viewed these items from the {product.category} collection.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </motion.div>
  );
};
