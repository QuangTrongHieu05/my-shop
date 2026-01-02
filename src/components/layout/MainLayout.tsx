import React from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { CartDrawer } from './CartDrawer';
import { useAuthStore } from '../../stores/authStore';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { user } = useAuthStore();

  // Background gradient based on role
  const backgroundGradients = {
    customer: 'from-slate-900 via-blue-950 to-indigo-950',
    staff: 'from-slate-900 via-amber-950 to-orange-950',
    manager: 'from-slate-900 via-rose-950 to-purple-950',
  };

  const bgGradient = user ? backgroundGradients[user.role] : backgroundGradients.customer;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgGradient}`}>
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="ml-64 pt-20 min-h-screen relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-6"
        >
          {children}
        </motion.div>
      </main>

      {/* Cart Drawer */}
      <CartDrawer />
    </div>
  );
}
