import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Bell, ShoppingCart, Menu, LogIn } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useCartStore } from '../../stores/cartStore';

interface NavbarProps {
  onMenuClick?: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const { user, isAuthenticated } = useAuthStore();
  const { getItemCount, setCartOpen } = useCartStore();
  const navigate = useNavigate();
  const itemCount = getItemCount();

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 right-0 left-64 h-20 bg-white/10 backdrop-blur-xl border-b border-white/10 z-30 px-6 flex items-center justify-between"
    >
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
      >
        <Menu className="text-white" size={24} />
      </button>

      {/* Search bar */}
      <div className="flex-1 max-w-xl mx-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm, đơn hàng..."
            className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications - only for authenticated users */}
        {isAuthenticated && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
          >
            <Bell className="text-white" size={20} />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full text-xs text-white flex items-center justify-center font-bold">
              3
            </span>
          </motion.button>
        )}

        {/* Cart (for all users, but login required to checkout) */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCartOpen(true)}
          className="relative p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
        >
          <ShoppingCart className="text-white" size={20} />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full text-xs text-white flex items-center justify-center font-bold">
              {itemCount}
            </span>
          )}
        </motion.button>

        {/* User avatar or Login button */}
        {isAuthenticated && user ? (
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 pl-4 border-l border-white/20"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-white">{user.name}</p>
              <p className="text-xs text-white/70 capitalize">{user.role}</p>
            </div>
            <img
              src={user.avatar}
              alt={user.name}
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-white/30"
            />
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/login/customer')}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/30"
          >
            <LogIn size={18} />
            <span>Đăng nhập</span>
          </motion.button>
        )}
      </div>
    </motion.header>
  );
}
