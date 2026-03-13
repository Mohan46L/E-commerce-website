import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight, Truck, ShieldCheck, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

export const CartPage = () => {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 bg-neutral-50 rounded-[40px]">
        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-black/5">
          <ShoppingBag className="w-10 h-10 text-neutral-300" />
        </div>
        <h2 className="text-3xl font-bold tracking-tighter mb-2">Your bag is empty</h2>
        <p className="text-neutral-500 font-medium max-w-xs mx-auto">Looks like you haven't added anything to your bag yet.</p>
        <Link 
          to="/"
          className="mt-8 inline-flex px-10 py-4 bg-black text-white rounded-2xl font-bold hover:scale-105 transition-all active:scale-95"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-bold tracking-tighter">Your Shopping Bag</h1>
        <Link to="/" className="text-sm font-bold flex items-center gap-2 hover:underline">
          <ChevronLeft className="w-4 h-4" /> Continue Shopping
        </Link>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="popLayout">
            {cart.map(item => (
              <motion.div 
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={item.id} 
                className="flex flex-col sm:flex-row gap-6 p-6 rounded-[32px] border border-neutral-100 bg-white hover:shadow-xl hover:shadow-black/5 transition-all group"
              >
                <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden bg-neutral-100 flex-shrink-0 relative">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    referrerPolicy="no-referrer" 
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">{item.brand}</p>
                      <Link to={`/product/${item.id}`} className="font-bold text-lg hover:underline">{item.name}</Link>
                      <p className="text-xs text-neutral-500 mt-1">{item.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                      <p className="text-xs text-neutral-400">${item.price.toFixed(2)} each</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <div className="flex items-center gap-4 bg-neutral-50 rounded-xl p-1.5 border border-neutral-100">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-lg transition-all"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white hover:shadow-sm rounded-lg transition-all"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" /> Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className="space-y-6">
          <div className="p-8 bg-neutral-50 rounded-[40px] space-y-6 sticky top-24">
            <h3 className="font-bold text-xl tracking-tight">Order Summary</h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-neutral-500">
                <span>Subtotal</span>
                <span className="font-bold text-black">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Shipping</span>
                <span className="font-bold text-emerald-600">{cartTotal > 100 ? 'FREE' : '$15.00'}</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Estimated Tax</span>
                <span className="font-bold text-black">${(cartTotal * 0.08).toFixed(2)}</span>
              </div>
              
              <div className="pt-6 border-t border-neutral-200 flex justify-between items-end">
                <div>
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Total Amount</p>
                  <p className="text-3xl font-bold tracking-tighter">${(cartTotal * 1.08 + (cartTotal > 100 ? 0 : 15)).toFixed(2)}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-neutral-100 space-y-3">
              <div className="flex items-center gap-3">
                <Truck className="w-4 h-4 text-neutral-400" />
                <p className="text-xs font-medium">Estimated delivery: <span className="font-bold">Mar 15 - Mar 17</span></p>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-neutral-400" />
                <p className="text-xs font-medium">Secure checkout guaranteed</p>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-black text-white py-5 rounded-2xl font-bold hover:bg-neutral-800 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
