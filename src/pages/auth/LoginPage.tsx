import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Mail, Lock, Eye, EyeOff, ArrowLeft, Sparkles } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import type { UserRole } from '../../types';

interface LoginPageProps {
  role: UserRole;
}

const roleConfig = {
  customer: {
    title: 'Khách hàng',
    subtitle: 'Đăng nhập để mua sắm và theo dõi đơn hàng',
    gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
    bgGradient: 'from-slate-900 via-blue-950 to-indigo-950',
    demoEmail: 'customer@myshop.com',
  },
  staff: {
    title: 'Nhân viên',
    subtitle: 'Đăng nhập để quản lý đơn hàng và kho',
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    bgGradient: 'from-slate-900 via-amber-950 to-orange-950',
    demoEmail: 'staff@myshop.com',
  },
  manager: {
    title: 'Quản lý',
    subtitle: 'Đăng nhập để quản trị hệ thống',
    gradient: 'from-rose-500 via-pink-500 to-purple-500',
    bgGradient: 'from-slate-900 via-rose-950 to-purple-950',
    demoEmail: 'admin@myshop.com',
  },
};

export function LoginPage({ role }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const config = roleConfig[role];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await login(email, password, role);

    if (result.success) {
      // Redirect based on role
      switch (role) {
        case 'customer':
          navigate('/');
          break;
        case 'staff':
          navigate('/staff');
          break;
        case 'manager':
          navigate('/manager');
          break;
      }
    } else {
      setError(result.message);
    }

    setIsLoading(false);
  };

  const handleDemoLogin = () => {
    setEmail(config.demoEmail);
    setPassword('demo123');
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${config.bgGradient} flex items-center justify-center p-4`}>
      {/* Background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        {/* Back button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Quay lại trang chủ</span>
        </Link>

        {/* Login card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className={`w-16 h-16 bg-gradient-to-br ${config.gradient} rounded-2xl flex items-center justify-center shadow-lg`}
            >
              <ShoppingBag className="text-white" size={32} />
            </motion.div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2">
              Đăng nhập - {config.title}
            </h1>
            <p className="text-white/60 text-sm">{config.subtitle}</p>
          </div>

          {/* Error message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-rose-500/20 border border-rose-500/30 rounded-xl text-rose-300 text-sm text-center"
            >
              {error}
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập email của bạn"
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="w-full pl-12 pr-12 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/70 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-white/30 bg-white/10 text-cyan-500 focus:ring-cyan-500"
                />
                Ghi nhớ đăng nhập
              </label>
              <button type="button" className="text-cyan-400 hover:underline">
                Quên mật khẩu?
              </button>
            </div>

            {/* Submit button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 bg-gradient-to-r ${config.gradient} text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Đang xử lý...
                </span>
              ) : (
                'Đăng nhập'
              )}
            </motion.button>
          </form>

          {/* Demo login button */}
          <div className="mt-4">
            <button
              onClick={handleDemoLogin}
              className="w-full py-3 bg-white/5 border border-white/20 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <Sparkles size={18} />
              Dùng tài khoản demo
            </button>
          </div>

          {/* Register link (only for customer) */}
          {role === 'customer' && (
            <p className="mt-6 text-center text-white/60 text-sm">
              Chưa có tài khoản?{' '}
              <Link to="/register" className="text-cyan-400 hover:underline font-medium">
                Đăng ký ngay
              </Link>
            </p>
          )}

          {/* Other login options */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-center text-white/50 text-sm mb-4">Đăng nhập với vai trò khác</p>
            <div className="flex justify-center gap-3">
              {role !== 'customer' && (
                <Link
                  to="/login/customer"
                  className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-xl text-sm hover:bg-cyan-500/30 transition-colors"
                >
                  Khách hàng
                </Link>
              )}
              {role !== 'staff' && (
                <Link
                  to="/login/staff"
                  className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-xl text-sm hover:bg-amber-500/30 transition-colors"
                >
                  Nhân viên
                </Link>
              )}
              {role !== 'manager' && (
                <Link
                  to="/login/admin"
                  className="px-4 py-2 bg-rose-500/20 text-rose-400 rounded-xl text-sm hover:bg-rose-500/30 transition-colors"
                >
                  Quản lý
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
