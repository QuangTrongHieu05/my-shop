import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  ShoppingCart, 
  DollarSign, 
  Users, 
  Package, 
  ArrowUpRight, 
  ArrowDownRight,
  Star,
  Eye
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// Sample data for charts
const revenueData = [
  { month: 'T1', revenue: 45000000, orders: 120, profit: 12000000 },
  { month: 'T2', revenue: 52000000, orders: 145, profit: 15000000 },
  { month: 'T3', revenue: 48000000, orders: 130, profit: 13500000 },
  { month: 'T4', revenue: 61000000, orders: 165, profit: 18000000 },
  { month: 'T5', revenue: 55000000, orders: 150, profit: 16000000 },
  { month: 'T6', revenue: 67000000, orders: 180, profit: 20000000 },
  { month: 'T7', revenue: 72000000, orders: 195, profit: 22000000 },
  { month: 'T8', revenue: 69000000, orders: 185, profit: 21000000 },
  { month: 'T9', revenue: 78000000, orders: 210, profit: 24000000 },
  { month: 'T10', revenue: 85000000, orders: 230, profit: 27000000 },
  { month: 'T11', revenue: 92000000, orders: 250, profit: 30000000 },
  { month: 'T12', revenue: 105000000, orders: 285, profit: 35000000 },
];

const categoryData = [
  { name: 'Điện tử', value: 35, color: '#06b6d4' },
  { name: 'Thời trang', value: 25, color: '#f43f5e' },
  { name: 'Gia dụng', value: 20, color: '#f59e0b' },
  { name: 'Sách', value: 12, color: '#8b5cf6' },
  { name: 'Khác', value: 8, color: '#10b981' },
];

const topProducts = [
  { id: 1, name: 'iPhone 15 Pro Max', sales: 156, revenue: 4680000000, image: 'https://picsum.photos/seed/iphone/100', trend: 12 },
  { id: 2, name: 'MacBook Air M3', sales: 89, revenue: 2670000000, image: 'https://picsum.photos/seed/macbook/100', trend: 8 },
  { id: 3, name: 'AirPods Pro 2', sales: 234, revenue: 1404000000, image: 'https://picsum.photos/seed/airpods/100', trend: -3 },
  { id: 4, name: 'iPad Pro 12.9', sales: 67, revenue: 1541000000, image: 'https://picsum.photos/seed/ipad/100', trend: 15 },
  { id: 5, name: 'Apple Watch Ultra', sales: 112, revenue: 2240000000, image: 'https://picsum.photos/seed/watch/100', trend: 5 },
];

const formatCurrency = (value: number) => {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1)}B`;
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  return new Intl.NumberFormat('vi-VN').format(value);
};

const StatCard = ({ 
  title, 
  value, 
  change, 
  icon, 
  gradient,
  delay 
}: { 
  title: string; 
  value: string; 
  change: number; 
  icon: React.ReactNode; 
  gradient: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ scale: 1.02, y: -5 }}
    className="relative overflow-hidden bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50`} />
    <div className="relative z-10">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium ${
          change >= 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
        }`}>
          {change >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(change)}%
        </div>
      </div>
      <h3 className="text-white/70 text-sm mb-1">{title}</h3>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  </motion.div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 backdrop-blur-xl p-4 rounded-2xl border border-white/20 shadow-xl">
        <p className="text-white font-semibold mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)} {entry.name === 'orders' ? 'đơn' : 'VND'}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function ManagerDashboard() {
  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Dashboard Quản lý 📊
          </h1>
          <p className="text-white/60">Tổng quan hoạt động kinh doanh tháng này</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-2xl shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 transition-shadow"
        >
          Xuất báo cáo
        </motion.button>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tổng doanh thu"
          value="829M VND"
          change={23}
          icon={<DollarSign className="text-white" size={24} />}
          gradient="from-cyan-500 to-blue-500"
          delay={0.1}
        />
        <StatCard
          title="Đơn hàng"
          value="2,245"
          change={18}
          icon={<ShoppingCart className="text-white" size={24} />}
          gradient="from-rose-500 to-pink-500"
          delay={0.2}
        />
        <StatCard
          title="Khách hàng"
          value="1,892"
          change={12}
          icon={<Users className="text-white" size={24} />}
          gradient="from-amber-500 to-orange-500"
          delay={0.3}
        />
        <StatCard
          title="Sản phẩm"
          value="456"
          change={-2}
          icon={<Package className="text-white" size={24} />}
          gradient="from-indigo-500 to-purple-500"
          delay={0.4}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">Biểu đồ Doanh thu</h2>
              <p className="text-white/60 text-sm">Thống kê theo tháng năm 2025</p>
            </div>
            <div className="flex gap-2">
              {['Doanh thu', 'Lợi nhuận'].map((label, i) => (
                <span
                  key={label}
                  className={`px-3 py-1 rounded-lg text-xs font-medium ${
                    i === 0
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'bg-rose-500/20 text-rose-400'
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" tickFormatter={(value) => formatCurrency(value)} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Doanh thu"
                  stroke="#06b6d4"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  name="Lợi nhuận"
                  stroke="#f43f5e"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorProfit)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
        >
          <h2 className="text-xl font-bold text-white mb-2">Danh mục bán chạy</h2>
          <p className="text-white/60 text-sm mb-4">Phân bổ theo phần trăm</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) =>
                    active && payload && payload[0] ? (
                      <div className="bg-slate-900/90 backdrop-blur-xl px-3 py-2 rounded-xl border border-white/20">
                        <p className="text-white text-sm">
                          {payload[0].name}: {payload[0].value}%
                        </p>
                      </div>
                    ) : null
                  }
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-white/70 text-xs">{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Orders Bar Chart & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
        >
          <h2 className="text-xl font-bold text-white mb-2">Số lượng đơn hàng</h2>
          <p className="text-white/60 text-sm mb-6">Thống kê đơn hàng theo tháng</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip content={<CustomTooltip />} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                </defs>
                <Bar
                  dataKey="orders"
                  name="Đơn hàng"
                  fill="url(#barGradient)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">Sản phẩm bán chạy</h2>
              <p className="text-white/60 text-sm">Top 5 sản phẩm trong tháng</p>
            </div>
            <button className="text-cyan-400 text-sm hover:underline">Xem tất cả</button>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl text-white font-bold text-sm">
                  {index + 1}
                </span>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium truncate">{product.name}</h3>
                  <p className="text-white/60 text-sm">{product.sales} đã bán</p>
                </div>
                <div className="text-right">
                  <p className="text-cyan-400 font-semibold">{formatCurrency(product.revenue)}</p>
                  <div className={`flex items-center justify-end gap-1 text-xs ${
                    product.trend >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}>
                    {product.trend >= 0 ? <TrendingUp size={12} /> : <ArrowDownRight size={12} />}
                    {Math.abs(product.trend)}%
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
      >
        <h2 className="text-xl font-bold text-white mb-6">Hoạt động gần đây</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: <ShoppingCart size={20} />, title: 'Đơn hàng mới', value: '15', color: 'from-cyan-500 to-blue-500', desc: 'Chờ xác nhận' },
            { icon: <Package size={20} />, title: 'Đang giao', value: '32', color: 'from-amber-500 to-orange-500', desc: 'Đang vận chuyển' },
            { icon: <Star size={20} />, title: 'Đánh giá mới', value: '8', color: 'from-rose-500 to-pink-500', desc: 'Chờ phản hồi' },
            { icon: <Eye size={20} />, title: 'Lượt truy cập', value: '2,456', color: 'from-indigo-500 to-purple-500', desc: 'Hôm nay' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white`}>
                {item.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{item.value}</p>
                <p className="text-white/60 text-sm">{item.title}</p>
                <p className="text-white/40 text-xs">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
