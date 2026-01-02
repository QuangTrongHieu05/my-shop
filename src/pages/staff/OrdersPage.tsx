import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Clock,
  Truck,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  ChevronDown,
  MapPin,
  Phone,
  Eye,
  Check,
  X,
} from 'lucide-react';
import { useOrderStore } from '../../stores/orderStore';
import { formatPrice, formatDate, shippingProviders } from '../../data/mockData';
import type { OrderStatus, Order } from '../../types';

const statusConfig: Record<OrderStatus, { label: string; icon: React.ReactNode; color: string; bgColor: string }> = {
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
    label: 'Đang giao hàng',
    icon: <Truck size={16} />,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-500/20',
  },
  delivered: {
    label: 'Đã giao hàng',
    icon: <CheckCircle2 size={16} />,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/20',
  },
  cancelled: {
    label: 'Đã hủy',
    icon: <XCircle size={16} />,
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/20',
  },
};

export function StaffOrdersPage() {
  const { orders, updateOrderStatus } = useOrderStore();
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders
    .filter((order) => {
      if (filterStatus !== 'all' && order.status !== filterStatus) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          order.id.toLowerCase().includes(query) ||
          order.customerName.toLowerCase().includes(query) ||
          order.customerPhone.includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleConfirmOrder = (orderId: string) => {
    updateOrderStatus(orderId, 'confirmed');
  };

  const handleShipOrder = (orderId: string) => {
    updateOrderStatus(orderId, 'shipping');
  };

  const handleDeliverOrder = (orderId: string) => {
    updateOrderStatus(orderId, 'delivered');
  };

  const pendingCount = orders.filter((o) => o.status === 'pending').length;
  const confirmedCount = orders.filter((o) => o.status === 'confirmed').length;
  const shippingCount = orders.filter((o) => o.status === 'shipping').length;

  return (
    <div className="pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">Quản lý đơn hàng 📋</h1>
        <p className="text-white/60">Xử lý và cập nhật trạng thái đơn hàng</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Chờ xác nhận', count: pendingCount, color: 'from-amber-500 to-orange-500', icon: <Clock size={20} /> },
          { label: 'Đã xác nhận', count: confirmedCount, color: 'from-cyan-500 to-blue-500', icon: <CheckCircle2 size={20} /> },
          { label: 'Đang giao', count: shippingCount, color: 'from-indigo-500 to-purple-500', icon: <Truck size={20} /> },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20"
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-3xl font-bold text-white">{stat.count}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-4 mb-6"
      >
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo mã đơn, tên khách, SĐT..."
            className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          />
        </div>

        {/* Status filter */}
        <div className="relative">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as OrderStatus | 'all')}
            className="appearance-none px-4 py-3 pr-10 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer min-w-[180px]"
          >
            <option value="all" className="bg-slate-800">Tất cả trạng thái</option>
            <option value="pending" className="bg-slate-800">Chờ xác nhận</option>
            <option value="confirmed" className="bg-slate-800">Đã xác nhận</option>
            <option value="shipping" className="bg-slate-800">Đang giao</option>
            <option value="delivered" className="bg-slate-800">Đã giao</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" size={18} />
        </div>
      </motion.div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 bg-white/5 rounded-2xl">
            <Package className="mx-auto text-white/30 mb-4" size={48} />
            <p className="text-white/60">Không có đơn hàng nào</p>
          </div>
        ) : (
          filteredOrders.map((order, index) => {
            const status = statusConfig[order.status];
            const shipping = shippingProviders.find((s) => s.id === order.shippingProvider);

            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden"
              >
                <div className="p-4 md:p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Order Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-cyan-400 font-bold">{order.id}</span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${status.bgColor} ${status.color}`}>
                          {status.icon}
                          {status.label}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                        <span>{order.customerName}</span>
                        <span>•</span>
                        <span>{order.customerPhone}</span>
                        <span>•</span>
                        <span>{formatDate(new Date(order.createdAt))}</span>
                      </div>
                    </div>

                    {/* Order Total */}
                    <div className="text-right">
                      <p className="text-white font-bold text-lg">{formatPrice(order.total)}</p>
                      <p className="text-white/60 text-sm">{order.items.length} sản phẩm</p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                        title="Xem chi tiết"
                      >
                        <Eye size={18} />
                      </motion.button>

                      {order.status === 'pending' && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleConfirmOrder(order.id)}
                          className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl flex items-center gap-2"
                        >
                          <Check size={16} />
                          Xác nhận
                        </motion.button>
                      )}

                      {order.status === 'confirmed' && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleShipOrder(order.id)}
                          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl flex items-center gap-2"
                        >
                          <Truck size={16} />
                          Giao hàng
                        </motion.button>
                      )}

                      {order.status === 'shipping' && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDeliverOrder(order.id)}
                          className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl flex items-center gap-2"
                        >
                          <CheckCircle2 size={16} />
                          Hoàn thành
                        </motion.button>
                      )}
                    </div>
                  </div>

                  {/* Products preview */}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                      {order.items.slice(0, 3).map((item) => (
                        <div key={item.product.id} className="flex items-center gap-2 bg-white/5 rounded-lg p-2">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-white text-sm font-medium truncate max-w-[150px]">
                              {item.product.name}
                            </p>
                            <p className="text-white/60 text-xs">x{item.quantity}</p>
                          </div>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="flex items-center px-3 bg-white/5 rounded-lg text-white/60 text-sm">
                          +{order.items.length - 3} sản phẩm khác
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[80vh] bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl border border-white/20 shadow-2xl z-50 overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">{selectedOrder.id}</h2>
                  <p className="text-white/60 text-sm">
                    {formatDate(new Date(selectedOrder.createdAt))}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Customer Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                      <Phone className="text-cyan-400" size={18} />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Khách hàng</p>
                      <p className="text-white font-medium">{selectedOrder.customerName}</p>
                      <p className="text-white/60 text-sm">{selectedOrder.customerPhone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-rose-500/20 rounded-xl flex items-center justify-center">
                      <MapPin className="text-rose-400" size={18} />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Địa chỉ</p>
                      <p className="text-white font-medium">{selectedOrder.shippingAddress}</p>
                    </div>
                  </div>
                </div>

                {/* Products */}
                <div>
                  <h3 className="text-white font-semibold mb-3">Sản phẩm ({selectedOrder.items.length})</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div key={item.product.id} className="flex gap-4 p-3 bg-white/5 rounded-xl">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-white font-medium">{item.product.name}</p>
                          <p className="text-white/60 text-sm">Số lượng: {item.quantity}</p>
                        </div>
                        <p className="text-cyan-400 font-semibold">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-white/5 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-white/70">
                    <span>Tạm tính</span>
                    <span>{formatPrice(selectedOrder.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Phí vận chuyển</span>
                    <span>{formatPrice(selectedOrder.shippingFee)}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-white/10">
                    <span>Tổng cộng</span>
                    <span className="text-cyan-400">{formatPrice(selectedOrder.total)}</span>
                  </div>
                </div>

                {selectedOrder.trackingNumber && (
                  <div className="flex items-center gap-3 p-4 bg-indigo-500/20 rounded-xl">
                    <Truck className="text-indigo-400" size={20} />
                    <div>
                      <p className="text-white/70 text-sm">Mã vận đơn</p>
                      <p className="text-indigo-400 font-bold">{selectedOrder.trackingNumber}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-white/10 flex gap-3">
                {selectedOrder.status === 'pending' && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleConfirmOrder(selectedOrder.id);
                      setSelectedOrder(null);
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2"
                  >
                    <Check size={18} />
                    Xác nhận đơn hàng
                  </motion.button>
                )}
                {selectedOrder.status === 'confirmed' && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleShipOrder(selectedOrder.id);
                      setSelectedOrder(null);
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2"
                  >
                    <Truck size={18} />
                    Bắt đầu giao hàng
                  </motion.button>
                )}
                {selectedOrder.status === 'shipping' && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleDeliverOrder(selectedOrder.id);
                      setSelectedOrder(null);
                    }}
                    className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 size={18} />
                    Đã giao thành công
                  </motion.button>
                )}
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
