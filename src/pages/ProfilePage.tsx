import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  User, 
  Package, 
  Heart, 
  Settings, 
  LogOut, 
  ChevronRight,
  CreditCard,
  MapPin,
  Bell,
  ShieldCheck
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../context/AuthContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const ProfilePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'profile', name: 'Personal Info', icon: User, path: '/profile' },
    { id: 'orders', name: 'Order History', icon: Package, path: '/orders' },
    { id: 'wishlist', name: 'My Wishlist', icon: Heart, path: '/wishlist' },
    { id: 'settings', name: 'Account Settings', icon: Settings, path: '/settings' },
  ];

  const currentItem = menuItems.find(item => item.path === location.pathname) || menuItems[0];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-8">
          <div className="flex items-center gap-4 p-6 bg-neutral-50 rounded-[32px] border border-neutral-100">
            <div className="w-14 h-14 bg-black text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg shadow-black/20">
              {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
            </div>
            <div>
              <p className="font-bold text-lg">{user?.name || 'User'}</p>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Premium Member</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map(item => (
              <Link
                key={item.id}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold transition-all group",
                  location.pathname === item.path 
                    ? "bg-black text-white shadow-xl shadow-black/10" 
                    : "text-neutral-500 hover:bg-neutral-50 hover:text-black"
                )}
              >
                <item.icon className={cn("w-5 h-5", location.pathname === item.path ? "text-white" : "text-neutral-400 group-hover:text-black")} />
                {item.name}
                <ChevronRight className={cn("w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-all", location.pathname === item.path && "opacity-100")} />
              </Link>
            ))}
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all mt-8 group"
            >
              <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Sign Out
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <main className="flex-1">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            <div className="border-b border-neutral-100 pb-8">
              <h1 className="text-4xl font-bold tracking-tighter">{currentItem.name}</h1>
              <p className="text-neutral-500 mt-2 text-lg">Manage your {currentItem.name.toLowerCase()} and preferences.</p>
            </div>

            {location.pathname === '/profile' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 border border-neutral-100 rounded-[40px] space-y-6 bg-white hover:shadow-xl hover:shadow-black/5 transition-all">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-xl">Contact Details</h3>
                    <button className="text-xs font-bold text-neutral-400 hover:text-black uppercase tracking-widest">Edit</button>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <p className="text-neutral-400 text-[10px] uppercase font-bold tracking-widest mb-1">Full Name</p>
                      <p className="font-bold text-lg">{user?.name || 'John Doe'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-400 text-[10px] uppercase font-bold tracking-widest mb-1">Email Address</p>
                      <p className="font-bold text-lg">{user?.email || 'john.doe@example.com'}</p>
                    </div>
                    <div>
                      <p className="text-neutral-400 text-[10px] uppercase font-bold tracking-widest mb-1">Phone Number</p>
                      <p className="font-bold text-lg">+1 (555) 000-0000</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 border border-neutral-100 rounded-[40px] space-y-6 bg-white hover:shadow-xl hover:shadow-black/5 transition-all">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-xl">Shipping Address</h3>
                    <button className="text-xs font-bold text-neutral-400 hover:text-black uppercase tracking-widest">Edit</button>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-14 h-14 bg-neutral-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-neutral-400" />
                    </div>
                    <div className="text-sm">
                      <p className="font-bold text-lg mb-1">Home</p>
                      <p className="text-neutral-500 leading-relaxed font-medium">123 Modern Street, Apt 4B<br />Design District, NY 10001</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {location.pathname === '/orders' && (
              <div className="space-y-6">
                {[1, 2, 3].map(order => (
                  <div key={order} className="p-8 border border-neutral-100 rounded-[40px] flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white hover:shadow-xl hover:shadow-black/5 transition-all group">
                    <div className="flex gap-6">
                      <div className="w-20 h-20 bg-neutral-50 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Package className="w-10 h-10 text-neutral-200" />
                      </div>
                      <div>
                        <p className="font-bold text-xl mb-1">Order #DP-392{order}</p>
                        <p className="text-sm text-neutral-400 font-medium">Placed on March {10 - order}, 2026</p>
                        <div className="mt-3 flex gap-2">
                          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest rounded-full">Delivered</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-2xl mb-2">$345.00</p>
                      <button className="px-6 py-2 bg-neutral-100 rounded-xl text-xs font-bold hover:bg-black hover:text-white transition-all">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {location.pathname === '/wishlist' && (
              <div className="text-center py-24 bg-neutral-50 rounded-[48px] flex flex-col items-center">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl shadow-black/5 mb-8">
                  <Heart className="w-10 h-10 text-neutral-200" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
                <p className="text-neutral-500 font-medium mb-10 max-w-sm">Save items you love to find them easily later.</p>
                <Link to="/" className="px-10 py-4 bg-black text-white rounded-2xl font-bold hover:scale-105 transition-all active:scale-95">
                  Explore Products
                </Link>
              </div>
            )}

            {location.pathname === '/settings' && (
              <div className="space-y-10">
                <div className="space-y-6">
                  <h3 className="font-bold text-2xl tracking-tight">Security & Notifications</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Email Notifications', icon: Bell, enabled: true },
                      { name: 'SMS Alerts', icon: Bell, enabled: false },
                      { name: 'Two-Factor Authentication', icon: ShieldCheck, enabled: true },
                    ].map(pref => (
                      <div key={pref.name} className="flex items-center justify-between p-6 bg-neutral-50 rounded-3xl border border-neutral-100">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                            <pref.icon className="w-5 h-5 text-neutral-400" />
                          </div>
                          <span className="font-bold">{pref.name}</span>
                        </div>
                        <div className={cn(
                          "w-12 h-6 rounded-full relative cursor-pointer transition-all duration-300",
                          pref.enabled ? "bg-black" : "bg-neutral-300"
                        )}>
                          <div className={cn(
                            "absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 shadow-sm",
                            pref.enabled ? "right-1" : "left-1"
                          )} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
};
