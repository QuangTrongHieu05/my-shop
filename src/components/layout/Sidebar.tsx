import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Home,
  ShoppingBag,
  User,
  Package,
  LayoutDashboard,
  Users,
  Boxes,
  ClipboardList,
  BarChart3,
  Settings,
  LogOut,
  LogIn,
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import type { UserRole } from '../../types';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  // Customer routes
  { label: 'Trang chủ', path: '/', icon: <Home size={20} />, roles: ['customer'] },
  { label: 'Cửa hàng', path: '/shop', icon: <ShoppingBag size={20} />, roles: ['customer'] },
  { label: 'Đơn hàng', path: '/orders', icon: <Package size={20} />, roles: ['customer'] },
  { label: 'Tài khoản', path: '/profile', icon: <User size={20} />, roles: ['customer'] },
  
  // Staff routes
  { label: 'Dashboard', path: '/staff', icon: <LayoutDashboard size={20} />, roles: ['staff'] },
  { label: 'Đơn hàng', path: '/staff/orders', icon: <ClipboardList size={20} />, roles: ['staff'] },
  { label: 'Kho hàng', path: '/staff/inventory', icon: <Boxes size={20} />, roles: ['staff'] },
  
  // Manager routes
  { label: 'Dashboard', path: '/manager', icon: <BarChart3 size={20} />, roles: ['manager'] },
  { label: 'Sản phẩm', path: '/manager/products', icon: <ShoppingBag size={20} />, roles: ['manager'] },
  { label: 'Đơn hàng', path: '/manager/orders', icon: <ClipboardList size={20} />, roles: ['manager'] },
  { label: 'Nhân sự', path: '/manager/staff', icon: <Users size={20} />, roles: ['manager'] },
  { label: 'Cài đặt', path: '/manager/settings', icon: <Settings size={20} />, roles: ['manager'] },
];

export function Sidebar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  
  // For non-authenticated users, show guest navigation
  const guestItems = [
    { label: 'Trang chủ', path: '/', icon: <Home size={20} />, roles: ['customer'] as UserRole[] },
    { label: 'Cửa hàng', path: '/shop', icon: <ShoppingBag size={20} />, roles: ['customer'] as UserRole[] },
  ];
  
  const filteredItems = isAuthenticated && user 
    ? navItems.filter((item) => item.roles.includes(user.role))
    : guestItems;

  const roleGradients: Record<UserRole, string> = {
    customer: 'from-cyan-600 via-blue-600 to-indigo-600',
    staff: 'from-amber-500 via-orange-500 to-red-500',
    manager: 'from-rose-500 via-pink-500 to-purple-600',
  };

  const gradient = user ? roleGradients[user.role] : roleGradients.customer;

  return (
    <motion.aside
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b ${gradient} p-4 flex flex-col z-40`}
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="flex items-center gap-3 px-4 py-6 mb-6"
      >
        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
          <ShoppingBag className="text-white" size={28} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">MyShop</h1>
          <p className="text-xs text-white/70">E-Commerce Pro</p>
        </div>
      </motion.div>

      {/* User info */}
      {isAuthenticated && user && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-3 px-4 py-3 mb-6 bg-white/10 backdrop-blur-sm rounded-2xl"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-xl object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user.name}</p>
            <p className="text-xs text-white/70 capitalize">{user.role}</p>
          </div>
        </motion.div>
      )}

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto">
        {filteredItems.map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-white text-gray-800 shadow-lg shadow-white/20'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </NavLink>
          </motion.div>
        ))}
      </nav>

      {/* Logout/Login button */}
      {isAuthenticated ? (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="flex items-center gap-3 px-4 py-3 mt-4 text-white/80 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300"
        >
          <LogOut size={20} />
          <span className="font-medium">Đăng xuất</span>
        </motion.button>
      ) : (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => navigate('/login/customer')}
          className="flex items-center gap-3 px-4 py-3 mt-4 text-white/80 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300"
        >
          <LogIn size={20} />
          <span className="font-medium">Đăng nhập</span>
        </motion.button>
      )}
    </motion.aside>
  );
}
