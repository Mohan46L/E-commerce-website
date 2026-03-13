import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useSearch } from '../context/SearchContext';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';
import { Search as SearchIcon, Filter } from 'lucide-react';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';
  const { setSearchQuery, searchResults } = useSearch();

  useEffect(() => {
    if (query) {
      setSearchQuery(query);
    }
  }, [query, setSearchQuery]);

  const handleSuggestionClick = (term: string) => {
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-neutral-100 pb-8">
        <div>
          <h1 className="text-5xl font-bold tracking-tighter">Search Results</h1>
          <p className="text-neutral-500 mt-2 text-lg">
            {searchResults.length > 0 
              ? `Found ${searchResults.length} items matching "${query}"`
              : `We couldn't find anything for "${query}"`
            }
          </p>
        </div>
        {searchResults.length > 0 && (
          <button className="flex items-center gap-2 px-6 py-3 bg-neutral-100 rounded-2xl font-bold text-sm hover:bg-neutral-200 transition-all">
            <Filter className="w-4 h-4" /> Filter Results
          </button>
        )}
      </div>

      {searchResults.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {searchResults.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-neutral-50 rounded-[48px] flex flex-col items-center">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl shadow-black/5 mb-8">
            <SearchIcon className="w-10 h-10 text-neutral-200" />
          </div>
          <h2 className="text-2xl font-bold mb-2">No matches found</h2>
          <p className="text-neutral-500 font-medium mb-12 max-w-sm">Try checking your spelling or use more general terms.</p>
          
          <div className="w-full max-w-lg">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-6">Popular Searches</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['iPhone 15', 'Mechanical Keyboard', 'Leather Jacket', 'Air Purifier', 'Coffee Maker', 'Sneakers'].map(term => (
                <button 
                  key={term}
                  onClick={() => handleSuggestionClick(term)}
                  className="px-6 py-3 bg-white border border-neutral-100 rounded-2xl text-sm font-bold hover:border-black hover:shadow-lg hover:shadow-black/5 transition-all active:scale-95"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
