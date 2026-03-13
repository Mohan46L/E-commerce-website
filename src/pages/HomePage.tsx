import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Truck, ShieldCheck, MessageSquare, Zap, TrendingUp, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data';
import { ProductCard } from '../components/ProductCard';

export const HomePage = () => {
  const categories = [
    { id: 'electronics', name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80' },
    { id: 'fashion', name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b830c6050?auto=format&fit=crop&w=800&q=80' },
    { id: 'home-appliances', name: 'Home & Appliances', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80' },
  ];

  const todaysDeals = products.filter(p => p.discountPercentage >= 30).slice(0, 4);
  const trendingProducts = products.filter(p => p.isBestseller).slice(0, 4);
  const recommendedProducts = products.slice(10, 14);

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative h-[70vh] rounded-[40px] overflow-hidden bg-neutral-900 flex items-center">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          alt="Hero"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 px-12 md:px-20 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Zap className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            Summer Sale is Live - Up to 50% Off
          </motion.div>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold text-white tracking-tighter leading-[0.85]"
          >
            ELEVATE YOUR <br /> LIFESTYLE.
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-xl text-white/80 font-medium max-w-xl"
          >
            Discover a curated collection of premium electronics, 
            fashion, and home essentials designed for the modern world.
          </motion.p>
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button 
              onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-5 bg-white text-black rounded-2xl font-bold flex items-center gap-2 hover:bg-neutral-200 transition-all hover:scale-105 active:scale-95"
            >
              Shop Now <ArrowRight className="w-4 h-4" />
            </button>
            <Link 
              to="/track-order"
              className="px-10 py-5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all"
            >
              Track Order
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold tracking-tighter">Shop by Category</h2>
            <p className="text-neutral-500 mt-2">Explore our diverse range of premium collections.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[400px] rounded-[32px] overflow-hidden cursor-pointer"
            >
              <Link to={`/category/${cat.id}`}>
                <img 
                  src={cat.image} 
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-3xl font-bold text-white tracking-tight mb-2">{cat.name}</h3>
                  <div className="flex items-center gap-2 text-white/80 text-sm font-bold group-hover:gap-4 transition-all">
                    Explore Collection <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Today's Deals */}
      <section>
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-red-500 fill-red-500" />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Today's Deals</h2>
              <p className="text-neutral-500">Limited time offers you can't miss.</p>
            </div>
          </div>
          <Link to="/category/electronics" className="text-sm font-bold hover:underline flex items-center gap-2">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {todaysDeals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="bg-neutral-50 -mx-4 px-4 py-20 rounded-[48px]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Trending Now</h2>
                <p className="text-neutral-500">The most popular picks this week.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Recommended For You */}
      <section>
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-black" />
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Recommended For You</h2>
              <p className="text-neutral-500">Based on your interests and browsing history.</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {recommendedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Signals */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-20 border-y border-neutral-100">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="w-16 h-16 bg-neutral-100 rounded-3xl flex items-center justify-center">
            <Truck className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Fast & Free Shipping</h3>
            <p className="text-sm text-neutral-500 max-w-[200px]">Free shipping on all orders over $100 with real-time tracking.</p>
          </div>
        </div>
        <div className="flex flex-col items-center text-center gap-6">
          <div className="w-16 h-16 bg-neutral-100 rounded-3xl flex items-center justify-center">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Secure Checkout</h3>
            <p className="text-sm text-neutral-500 max-w-[200px]">Your security is our priority. 100% encrypted payments.</p>
          </div>
        </div>
        <div className="flex flex-col items-center text-center gap-6">
          <div className="w-16 h-16 bg-neutral-100 rounded-3xl flex items-center justify-center">
            <MessageSquare className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">24/7 Expert Support</h3>
            <p className="text-sm text-neutral-500 max-w-[200px]">Our dedicated support team is always here to help you.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
