import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, CheckCircle, ArrowLeft } from 'lucide-react';

export const CheckoutPage = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    paymentMethod: 'cod'
  });

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <button 
          onClick={() => navigate('/')}
          className="bg-black text-white px-8 py-3 rounded-full font-bold"
        >
          Go Shopping
        </button>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else if (step === 2) {
      // Simulate order placement
      setStep(3);
      clearCart();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-100 -translate-y-1/2 z-0" />
        {[1, 2, 3].map((s) => (
          <div 
            key={s}
            className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
              step >= s ? 'bg-black text-white' : 'bg-neutral-100 text-neutral-400'
            }`}
          >
            {step > s ? <CheckCircle className="w-5 h-5" /> : s}
          </div>
        ))}
      </div>

      {step === 1 && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-8">Shipping Address</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-neutral-400">Full Name</label>
                <input 
                  required
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black/5"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-neutral-400">Phone Number</label>
                <input 
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black/5"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-neutral-400">Address</label>
                <input 
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black/5"
                  placeholder="123 Main St"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-neutral-400">City</label>
                  <input 
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black/5"
                    placeholder="New York"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-neutral-400">Zip Code</label>
                  <input 
                    required
                    name="zip"
                    value={formData.zip}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black/5"
                    placeholder="10001"
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="w-full bg-black text-white py-4 rounded-xl font-bold mt-4 hover:bg-neutral-800 transition-colors"
              >
                Continue to Payment
              </button>
            </form>
          </div>

          <div className="bg-neutral-50 p-8 rounded-[32px] h-fit">
            <h3 className="font-bold text-xl mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.image} className="w-16 h-16 rounded-xl object-cover" alt={item.name} />
                  <div className="flex-1">
                    <p className="text-sm font-bold line-clamp-1">{item.name}</p>
                    <p className="text-xs text-neutral-500">Qty: {item.quantity}</p>
                    <p className="text-sm font-bold mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 pt-4 border-t border-neutral-200">
              <div className="flex justify-between text-sm text-neutral-500">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-neutral-500">
                <span>Shipping</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-4">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="max-w-2xl mx-auto"
        >
          <button 
            onClick={() => setStep(1)}
            className="flex items-center gap-2 text-sm font-bold mb-8 hover:text-neutral-500 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Shipping
          </button>
          
          <h2 className="text-3xl font-bold tracking-tight mb-8">Payment Method</h2>
          
          <div className="space-y-4">
            <button 
              onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'cod' }))}
              className={`w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                formData.paymentMethod === 'cod' ? 'border-black bg-neutral-50' : 'border-neutral-100 hover:border-neutral-200'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">Cash on Delivery</p>
                  <p className="text-xs text-neutral-500">Pay when you receive the package</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                formData.paymentMethod === 'cod' ? 'border-black' : 'border-neutral-200'
              }`}>
                {formData.paymentMethod === 'cod' && <div className="w-3 h-3 bg-black rounded-full" />}
              </div>
            </button>

            <button 
              onClick={() => setFormData(prev => ({ ...prev, paymentMethod: 'online' }))}
              className={`w-full p-6 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                formData.paymentMethod === 'online' ? 'border-black bg-neutral-50' : 'border-neutral-100 hover:border-neutral-200'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold">Online Payment</p>
                  <p className="text-xs text-neutral-500">Credit Card, Debit Card, or UPI</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                formData.paymentMethod === 'online' ? 'border-black' : 'border-neutral-200'
              }`}>
                {formData.paymentMethod === 'online' && <div className="w-3 h-3 bg-black rounded-full" />}
              </div>
            </button>

            {formData.paymentMethod === 'online' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-6 bg-neutral-50 rounded-2xl space-y-4"
              >
                <div className="flex gap-4">
                  <div className="flex-1 bg-white p-3 rounded-xl border border-neutral-200 text-center text-xs font-bold">VISA</div>
                  <div className="flex-1 bg-white p-3 rounded-xl border border-neutral-200 text-center text-xs font-bold">MASTERCARD</div>
                  <div className="flex-1 bg-white p-3 rounded-xl border border-neutral-200 text-center text-xs font-bold">UPI</div>
                </div>
                <input 
                  className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none"
                  placeholder="Card Number"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none"
                    placeholder="MM/YY"
                  />
                  <input 
                    className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none"
                    placeholder="CVV"
                  />
                </div>
              </motion.div>
            )}

            <button 
              onClick={handleSubmit}
              className="w-full bg-black text-white py-4 rounded-xl font-bold mt-8 hover:bg-neutral-800 transition-colors"
            >
              Place Order - ${cartTotal.toFixed(2)}
            </button>
          </div>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20 bg-neutral-50 rounded-[40px]"
        >
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/20">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h2 className="text-4xl font-bold tracking-tighter mb-4">Order Placed Successfully!</h2>
          <p className="text-neutral-500 mb-8 max-w-md mx-auto font-medium">
            Thank you for shopping with Davidpouli Store. Your order ID is <span className="text-black font-bold">#ORD-{Math.floor(Math.random() * 1000000)}</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => navigate('/track-order')}
              className="bg-black text-white px-10 py-4 rounded-2xl font-bold hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95"
            >
              Track Your Order
            </button>
            <button 
              onClick={() => navigate('/')}
              className="bg-white text-black border border-neutral-200 px-10 py-4 rounded-2xl font-bold hover:bg-neutral-50 transition-all hover:scale-105 active:scale-95"
            >
              Continue Shopping
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
