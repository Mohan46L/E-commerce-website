import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Truck, CheckCircle, Clock, MapPin, Search } from 'lucide-react';

const stages = [
  { id: 'placed', label: 'Order Placed', icon: Clock, date: 'Mar 10, 2026' },
  { id: 'packed', label: 'Order Packed', icon: Package, date: 'Mar 11, 2026' },
  { id: 'shipped', label: 'Shipped', icon: Truck, date: 'Mar 12, 2026' },
  { id: 'delivery', label: 'Out for Delivery', icon: MapPin, date: 'Expected Today' },
  { id: 'delivered', label: 'Delivered', icon: CheckCircle, date: 'Pending' },
];

export const TrackOrderPage = () => {
  const [orderId, setOrderId] = useState('');
  const [isTracked, setIsTracked] = useState(false);
  const currentStageIndex = 2; // Mocking "Shipped" stage

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim()) {
      setIsTracked(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tighter mb-4">Track Your Order</h1>
        <p className="text-neutral-500">Enter your order ID to see the real-time status of your delivery.</p>
      </div>

      <div className="bg-white rounded-[32px] shadow-xl shadow-black/5 p-8 mb-12">
        <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input 
              type="text" 
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Order ID (e.g., #DP-123456)"
              className="w-full bg-neutral-50 border border-neutral-100 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-black/5"
            />
          </div>
          <button 
            type="submit"
            className="bg-black text-white px-8 py-4 rounded-2xl font-bold hover:bg-neutral-800 transition-colors"
          >
            Track Order
          </button>
        </form>
      </div>

      {isTracked && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] shadow-xl shadow-black/5 overflow-hidden"
        >
          <div className="p-8 border-b border-neutral-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1">Order ID</p>
              <h2 className="text-xl font-bold">{orderId}</h2>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-1">Estimated Delivery</p>
              <h2 className="text-xl font-bold">Mar 14, 2026</h2>
            </div>
          </div>

          <div className="p-8 md:p-12">
            <div className="relative">
              {/* Progress Line */}
              <div className="absolute left-6 md:left-0 md:top-6 md:w-full h-full md:h-0.5 bg-neutral-100">
                <div 
                  className="absolute top-0 left-0 h-full md:h-full bg-black transition-all duration-1000"
                  style={{ 
                    width: typeof window !== 'undefined' && window.innerWidth >= 768 ? `${(currentStageIndex / (stages.length - 1)) * 100}%` : '2px',
                    height: typeof window !== 'undefined' && window.innerWidth < 768 ? `${(currentStageIndex / (stages.length - 1)) * 100}%` : '100%'
                  }}
                />
              </div>

              {/* Stages */}
              <div className="relative flex flex-col md:flex-row justify-between gap-8 md:gap-0">
                {stages.map((stage, index) => {
                  const Icon = stage.icon;
                  const isCompleted = index <= currentStageIndex;
                  const isCurrent = index === currentStageIndex;

                  return (
                    <div key={stage.id} className="flex md:flex-col items-center gap-4 md:gap-4 md:text-center">
                      <div className={`
                        w-12 h-12 rounded-2xl flex items-center justify-center z-10 transition-colors duration-500
                        ${isCompleted ? 'bg-black text-white' : 'bg-white border-2 border-neutral-100 text-neutral-300'}
                        ${isCurrent ? 'ring-4 ring-black/10' : ''}
                      `}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className={`font-bold text-sm ${isCompleted ? 'text-black' : 'text-neutral-400'}`}>
                          {stage.label}
                        </p>
                        <p className="text-xs text-neutral-400">{stage.date}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="bg-neutral-50 p-8 flex flex-col md:flex-row gap-8">
            <div className="flex-1">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Shipping Address
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                John Doe<br />
                123 Premium Street, Luxury Tower<br />
                New York, NY 10001<br />
                United States
              </p>
            </div>
            <div className="flex-1">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Package className="w-4 h-4" /> Package Details
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                1x iPhone 15 Pro Max (Titanium Blue)<br />
                Weight: 0.5kg<br />
                Carrier: Davidpouli Express
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
