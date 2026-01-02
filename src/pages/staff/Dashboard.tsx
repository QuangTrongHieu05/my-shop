import React from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  Clock, 
  Truck, 
  CheckCircle2, 
  AlertCircle,
  ArrowUpRight,
  Filter,
  Search
} from 'lucide-react';

// Sample orders data
const orders = [
  {
    id: 'ORD-001',
    customerName: 'Nguyễn Văn A',
    items: 3,
    total: 15990000,
    status: 'pending',
    createdAt: '2025-01-02 09:30',
    address: '123 Nguyễn Huệ, Q.1, TP.HCM',
  },
  {
    id: 'ORD-002',
    customerName: 'Trần Thị B',
    items: 1,
    total: 34990000,
    status: 'confirmed',
    createdAt: '2025-01-02 08:15',
    address: '456 Lê Lợi, Q.3, TP.HCM',
  },
  {
    id: 'ORD-003',
    customerName: 'Lê Văn C',
    items: 5,
    total: 8750000,
    status: 'shipping',
    createdAt: '2025-01-01 16:45',
    address: '789 Hai Bà Trưng, Q.5, TP.HCM',
  },
  {
    id: 'ORD-004',
    customerName: 'Phạm Thị D',
    items: 2,
    total: 12490000,
    status: 'delivered',
    createdAt: '2025-01-01 10:20',
    address: '321 CMT8, Q.10, TP.HCM',
  },
];

const statusConfig: Record<string, { label: string; icon: React.ReactNode; color: string; bgColor: string }> = {
  pending: {
    label: 'Chờ xác nhận',
    icon: <Clock size={16} />,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/20',
  },
  confirmed: {
    label: 'Đã xác nhận',
    icon: <CheckCircle2 size={16} />,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/20',
  },
  shipping: {
    label: 'Đang giao',
    icon: <Truck size={16} />,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-500/20',
  },
  delivered: {
    label: 'Đã giao',
    icon: <CheckCircle2 size={16} />,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/20',
  },
  cancelled: {
    label: 'Đã hủy',
    icon: <AlertCircle size={16} />,
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/20',
  },
};

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

export function StaffDashboard() {
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const shippingOrders = orders.filter((o) => o.status === 'shipping').length;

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
            Dashboard Nhân viên 👋
          </h1>
          <p className="text-white/60">Quản lý đơn hàng và kho hàng</p>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Đơn mới', value: pendingOrders, icon: <Clock size={24} />, color: 'from-amber-500 to-orange-500', desc: 'Cần xử lý' },
          { title: 'Đang giao', value: shippingOrders, icon: <Truck size={24} />, color: 'from-cyan-500 to-blue-500', desc: 'Đang vận chuyển' },
          { title: 'Hoàn thành', value: 156, icon: <CheckCircle2 size={24} />, color: 'from-emerald-500 to-teal-500', desc: 'Tháng này' },
          { title: 'Sản phẩm', value: 89, icon: <Package size={24} />, color: 'from-rose-500 to-pink-500', desc: 'Cần nhập thêm' },
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="relative overflow-hidden bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-20`} />
            <div className="relative z-10">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4`}>
                {stat.icon}
              </div>
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-white/70">{stat.title}</p>
              <p className="text-white/50 text-sm">{stat.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Orders List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-xl font-bold text-white">Đơn hàng gần đây</h2>
            <div className="flex gap-3">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={18} />
                <input
                  type="text"
                  placeholder="Tìm đơn hàng..."
                  className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white hover:bg-white/20 transition-colors">
                <Filter size={18} />
                Lọc
              </button>
            </div>
          </div>
        </div>

        {/* Orders */}
        <div className="divide-y divide-white/10">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="p-4 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold">
                  {order.id.slice(-3)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-semibold">{order.id}</h3>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${statusConfig[order.status].bgColor} ${statusConfig[order.status].color}`}>
                      {statusConfig[order.status].icon}
                      {statusConfig[order.status].label}
                    </span>
                  </div>
                  <p className="text-white/70 text-sm">{order.customerName}</p>
                  <p className="text-white/50 text-xs truncate">{order.address}</p>
                </div>
                <div className="text-right">
                  <p className="text-cyan-400 font-semibold">{formatPrice(order.total)}</p>
                  <p className="text-white/50 text-sm">{order.items} sản phẩm</p>
                  <p className="text-white/40 text-xs">{order.createdAt}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors"
                >
                  <ArrowUpRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 text-center">
          <button className="text-cyan-400 hover:underline text-sm font-medium">
            Xem tất cả đơn hàng →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
