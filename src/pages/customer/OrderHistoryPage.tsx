import React from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, Truck, CheckCircle2, XCircle, MapPin, Phone, ChevronRight } from 'lucide-react';
import { useOrderStore } from '../../stores/orderStore';
import { useAuthStore } from '../../stores/authStore';
import { formatPrice, formatDate, shippingProviders } from '../../data/mockData';
import type { OrderStatus } from '../../types';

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

export function OrderHistoryPage() {
  const { user } = useAuthStore();
  const { orders } = useOrderStore();

  const customerOrders = orders
    .filter((order) => order.customerId === user?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (customerOrders.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6"
        >
          <Package className="text-white/30" size={48} />
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-2">Chưa có đơn hàng</h2>
        <p className="text-white/60 mb-6">Bạn chưa đặt đơn hàng nào. Hãy mua sắm ngay!</p>
        <motion.a
          href="/shop"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-2xl"
        >
          Mua sắm ngay
        </motion.a>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">Đơn hàng của tôi 📦</h1>
        <p className="text-white/60">Theo dõi trạng thái {customerOrders.length} đơn hàng</p>
      </motion.div>

      {/* Orders List */}
      <div className="space-y-6">
        {customerOrders.map((order, index) => {
          const status = statusConfig[order.status];
          const shipping = shippingProviders.find((s) => s.id === order.shippingProvider);

          return (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden"
            >
              {/* Order Header */}
              <div className="p-4 md:p-6 border-b border-white/10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-cyan-400 font-bold">{order.id}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${status.bgColor} ${status.color}`}>
                        {status.icon}
                        {status.label}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm">
                      Đặt lúc: {formatDate(new Date(order.createdAt))}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">{formatPrice(order.total)}</p>
                    <p className="text-white/60 text-sm">{order.items.length} sản phẩm</p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-4 md:p-6 space-y-4">
                {order.items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium truncate">{item.product.name}</h3>
                      <p className="text-white/60 text-sm">Số lượng: {item.quantity}</p>
                      <p className="text-cyan-400 font-semibold">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Details */}
              <div className="p-4 md:p-6 bg-white/5 border-t border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Shipping */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Truck className="text-amber-400" size={18} />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Vận chuyển</p>
                      <p className="text-white font-medium">{shipping?.name || 'Tiêu chuẩn'}</p>
                      {order.trackingNumber && (
                        <p className="text-cyan-400 text-sm">{order.trackingNumber}</p>
                      )}
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-rose-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-rose-400" size={18} />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Địa chỉ giao hàng</p>
                      <p className="text-white font-medium line-clamp-2">{order.shippingAddress}</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="text-indigo-400" size={18} />
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Số điện thoại</p>
                      <p className="text-white font-medium">{order.customerPhone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Timeline */}
              {(order.status === 'shipping' || order.status === 'delivered') && (
                <div className="p-4 md:p-6 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-emerald-500" />
                      <span className="text-white/70 text-sm">Đặt hàng</span>
                    </div>
                    <div className="flex-1 h-0.5 bg-emerald-500" />
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-emerald-500" />
                      <span className="text-white/70 text-sm">Xác nhận</span>
                    </div>
                    <div className={`flex-1 h-0.5 ${order.status === 'shipping' || order.status === 'delivered' ? 'bg-emerald-500' : 'bg-white/20'}`} />
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-full ${order.status === 'delivered' ? 'bg-emerald-500' : 'bg-indigo-500 animate-pulse'}`} />
                      <span className="text-white/70 text-sm">Đang giao</span>
                    </div>
                    <div className={`flex-1 h-0.5 ${order.status === 'delivered' ? 'bg-emerald-500' : 'bg-white/20'}`} />
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-full ${order.status === 'delivered' ? 'bg-emerald-500' : 'bg-white/20'}`} />
                      <span className="text-white/70 text-sm">Hoàn thành</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
