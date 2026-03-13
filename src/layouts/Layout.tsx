import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Search, 
  User, 
  Menu, 
  X, 
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useSearch } from '../context/SearchContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const { cartCount } = useCart();
  const { searchQuery, setSearchQuery, suggestions } = useSearch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Electronics', path: '/category/electronics' },
    { name: 'Fashion', path: '/category/fashion' },
    { name: 'Home & Appliances', path: '/category/home-appliances' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tighter">DAVIDPOULI</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          {navLinks.map(link => (
            <Link 
              key={link.path}
              to={link.path}
              className={cn(
                "hover:text-black transition-colors relative py-1",
                location.pathname === link.path && "text-black after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <Link to="/profile" className="p-2 hover:bg-black/5 rounded-full transition-colors hidden sm:block">
            <User className="w-5 h-5" />
          </Link>

          <Link to="/cart" className="p-2 hover:bg-black/5 rounded-full transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </Link>

          <button 
            className="md:hidden p-2 hover:bg-black/5 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-black/5 p-4 shadow-xl"
          >
            <div className="max-w-3xl mx-auto relative">
              <form onSubmit={handleSearchSubmit}>
                <input 
                  autoFocus
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, categories..."
                  className="w-full bg-neutral-100 rounded-2xl px-6 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-black/5"
                />
                <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black text-white rounded-xl">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
              
              {suggestions.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider px-2">Suggestions</p>
                  {suggestions.map(s => (
                    <button 
                      key={s}
                      onClick={() => {
                        setSearchQuery(s);
                        navigate(`/search?q=${encodeURIComponent(s)}`);
                        setIsSearchOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-neutral-50 rounded-xl text-sm transition-colors flex items-center justify-between group"
                    >
                      {s}
                      <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-black" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-[70] p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <span className="font-bold text-xl tracking-tighter">DAVIDPOULI</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-neutral-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map(link => (
                  <Link 
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-2xl font-bold tracking-tight",
                      location.pathname === link.path ? "text-black" : "text-neutral-400"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="border-neutral-100" />
                <Link 
                  to="/profile" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-bold tracking-tight text-neutral-400"
                >
                  My Profile
                </Link>
                <Link 
                  to="/wishlist" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xl font-bold tracking-tight text-neutral-400"
                >
                  Wishlist
                </Link>
              </div>

              <div className="mt-auto pt-12">
                <div className="p-6 bg-neutral-50 rounded-3xl">
                  <p className="text-sm font-bold mb-2">Need help?</p>
                  <p className="text-xs text-neutral-500 mb-4">Our AI assistant is available 24/7 to help you find the perfect product.</p>
                  <button className="w-full bg-black text-white py-3 rounded-xl text-sm font-bold">
                    Chat with AI
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tighter">DAVIDPOULI</span>
          </div>
          <p className="text-sm text-neutral-500 leading-relaxed">
            The world's most advanced e-commerce platform. 
            Curated by AI, delivered by humans.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6">Shop</h4>
          <ul className="space-y-4 text-sm text-neutral-500">
            <li><Link to="/" className="hover:text-black">All Products</Link></li>
            <li><Link to="/category/electronics" className="hover:text-black">Electronics</Link></li>
            <li><Link to="/category/fashion" className="hover:text-black">Fashion</Link></li>
            <li><Link to="/category/home-appliances" className="hover:text-black">Home & Appliances</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Account</h4>
          <ul className="space-y-4 text-sm text-neutral-500">
            <li><Link to="/profile" className="hover:text-black">My Profile</Link></li>
            <li><Link to="/orders" className="hover:text-black">Order History</Link></li>
            <li><Link to="/wishlist" className="hover:text-black">Wishlist</Link></li>
            <li><Link to="/settings" className="hover:text-black">Settings</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Newsletter</h4>
          <p className="text-sm text-neutral-500 mb-4">Get 10% off your first order.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Email" className="flex-1 bg-white border border-neutral-200 rounded-xl px-4 py-2 text-sm focus:outline-none" />
            <button className="bg-black text-white px-4 py-2 rounded-xl text-sm font-bold">Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400 font-medium">
        <p>© 2026 Davidpouli Store Inc. All rights reserved.</p>
        <div className="flex gap-8">
          <button className="hover:text-black">Privacy Policy</button>
          <button className="hover:text-black">Terms of Service</button>
          <button className="hover:text-black">Cookie Settings</button>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toast } = useCart();

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main className="pt-24 pb-20 max-w-7xl mx-auto px-4">
        {children}
      </main>
      <Footer />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-black text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-medium text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
