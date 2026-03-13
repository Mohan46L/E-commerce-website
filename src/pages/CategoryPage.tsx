import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data';
import { ProductCard } from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ChevronDown, X, SlidersHorizontal } from 'lucide-react';

export const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2500]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [availability, setAvailability] = useState<string[]>([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  const categoryProducts = useMemo(() => {
    if (!id) return products;
    const searchSlug = id.replace(/-/g, '').toLowerCase();
    return products.filter(p => p.category.toLowerCase().replace(/[^a-z0-9]/g, '').includes(searchSlug));
  }, [id]);

  const brands = useMemo(() => {
    const b = new Set<string>();
    categoryProducts.forEach(p => b.add(p.brand));
    return Array.from(b);
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    let result = categoryProducts.filter(p => {
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const matchesRating = p.rating >= minRating;
      const matchesAvailability = availability.length === 0 || availability.includes(p.stockStatus);
      return matchesPrice && matchesBrand && matchesRating && matchesAvailability;
    });

    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'newest') result.sort((a, b) => (a.isNew ? -1 : 1));

    return result;
  }, [categoryProducts, priceRange, selectedBrands, minRating, sortBy]);

  const categoryTitle = id ? id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'All Products';

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleAvailability = (status: string) => {
    setAvailability(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  const FilterSidebar = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Price Range</h3>
        <div className="space-y-4">
          <input 
            type="range" 
            min="0" 
            max="2500" 
            step="50"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full accent-black"
          />
          <div className="flex items-center justify-between text-sm font-medium">
            <span>$0</span>
            <span>Up to ${priceRange[1]}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Availability</h3>
        <div className="space-y-2">
          {['In Stock', 'Out of Stock'].map(status => (
            <label key={status} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={availability.includes(status)}
                onChange={() => toggleAvailability(status)}
                className="w-4 h-4 rounded border-neutral-300 text-black focus:ring-black"
              />
              <span className="text-sm text-neutral-600 group-hover:text-black transition-colors">{status}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Brands</h3>
        <div className="space-y-2">
          {brands.map(brand => (
            <label key={brand} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="w-4 h-4 rounded border-neutral-300 text-black focus:ring-black"
              />
              <span className="text-sm text-neutral-600 group-hover:text-black transition-colors">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Rating</h3>
        <div className="space-y-2">
          {[4, 3, 2].map(rating => (
            <label key={rating} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="radio" 
                name="rating"
                checked={minRating === rating}
                onChange={() => setMinRating(rating)}
                className="w-4 h-4 text-black focus:ring-black"
              />
              <span className="text-sm text-neutral-600 group-hover:text-black transition-colors">
                {rating} Stars & Above
              </span>
            </label>
          ))}
          <button 
            onClick={() => setMinRating(0)}
            className="text-xs font-bold text-neutral-400 hover:text-black transition-colors mt-2"
          >
            Clear Rating Filter
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-100 pb-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{categoryTitle}</h1>
          <p className="text-neutral-500 mt-2">Showing {filteredProducts.length} of {categoryProducts.length} products</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowMobileFilters(true)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-neutral-100 rounded-xl text-sm font-bold"
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
          
          <div className="relative group">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-neutral-100 rounded-xl px-6 py-3 pr-12 text-sm font-bold focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex gap-12">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-64 shrink-0">
          <FilterSidebar />
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-neutral-50 rounded-[32px]">
              <SlidersHorizontal className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-neutral-500 max-w-xs mx-auto">Try adjusting your filters to find what you're looking for.</p>
              <button 
                onClick={() => {
                  setPriceRange([0, 2500]);
                  setSelectedBrands([]);
                  setMinRating(0);
                  setAvailability([]);
                }}
                className="mt-6 text-sm font-bold underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-[101] p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold tracking-tight">Filters</h2>
                <button onClick={() => setShowMobileFilters(false)} className="p-2 hover:bg-neutral-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <FilterSidebar />
              <button 
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-black text-white py-4 rounded-2xl font-bold mt-12"
              >
                Show {filteredProducts.length} Results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
