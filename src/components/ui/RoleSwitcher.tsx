import React from 'react';
import { motion } from 'framer-motion';
import { User, Shield, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import type { UserRole } from '../../types';

const roles: { role: UserRole; label: string; icon: React.ReactNode; color: string }[] = [
  { role: 'customer', label: 'Khách hàng', icon: <User size={18} />, color: 'from-cyan-500 to-blue-500' },
  { role: 'staff', label: 'Nhân viên', icon: <Shield size={18} />, color: 'from-amber-500 to-orange-500' },
  { role: 'manager', label: 'Quản lý', icon: <ShieldCheck size={18} />, color: 'from-rose-500 to-pink-500' },
];

export function RoleSwitcher() {
  const { user, switchRole } = useAuthStore();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-2 p-2 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl"
      >
        <span className="px-3 text-sm font-medium text-white/70">Chuyển vai trò:</span>
        {roles.map(({ role, label, icon, color }) => (
          <motion.button
            key={role}
            onClick={() => switchRole(role)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
              user?.role === role
                ? `bg-gradient-to-r ${color} text-white shadow-lg`
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {icon}
            <span className="hidden sm:inline">{label}</span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
