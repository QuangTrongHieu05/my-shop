import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Truck,
  CreditCard,
  Wallet,
  CheckCircle2,
  ShoppingBag,
  Package,
  Clock,
} from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';
import { useOrderStore } from '../../stores/orderStore';
import { useAuthStore } from '../../stores/authStore';
import { shippingProviders, formatPrice } from '../../data/mockData';

const paymentMethods = [
  { id: 'cod', name: 'Thanh toán khi nhận hàng', icon: <Package size={20} />, description: 'Thanh toán bằng tiền mặt' },
  { id: 'banking', name: 'Chuyển khoản ngân hàng', icon: <CreditCard size={20} />, description: 'Quét mã QR để thanh toán' },
  { id: 'momo', name: 'Ví MoMo', icon: <Wallet size={20} />, description: 'Thanh toán qua ví điện tử' },
  { id: 'zalopay', name: 'ZaloPay', icon: <Wallet size={20} />, description: 'Thanh toán qua ZaloPay' },
];

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { createOrder } = useOrderStore();
  const { user } = useAuthStore();

  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [address, setAddress] = useState(user?.address || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [isLoading, setIsLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<any>(null);

  const subtotal = getSubtotal();
  const shipping = shippingProviders.find((s) => s.id === selectedShipping);
  const shippingFee = shipping?.price || 20000;
  const total = subtotal + shippingFee;

  const handleSubmit = async () => {
    if (!user) {
      navigate('/login/customer');
      return;
    }

    if (!address.trim() || !phone.trim()) {
      alert('Vui lòng nhập đầy đủ thông tin giao hàng');
      return;
    }

    setIsLoading(true);

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const order = createOrder({
      customerId: user.id,
      customerName: user.name,
      customerPhone: phone,
      items,
      shippingAddress: address,
      shippingProvider: selectedShipping,
      paymentMethod: selectedPayment,
    });

    setCreatedOrder(order);
    setOrderSuccess(true);
    clearCart();
    setIsLoading(false);
  };

  if (items.length === 0 && !orderSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6"
        >
          <ShoppingBag className="text-white/30" size={48} />
        </motion.div>
        <h2 className="text-2xl font-bold text-white mb-2">Giỏ hàng trống</h2>
        <p className="text-white/60 mb-6">Hãy thêm sản phẩm vào giỏ hàng trước khi thanh toán</p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/shop')}
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-2xl"
        >
          Tiếp tục mua sắm
        </motion.button>
      </div>
    );
  }

  // Success screen
  if (orderSuccess && createdOrder) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg mx-auto text-center py-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/25"
        >
          <CheckCircle2 className="text-white" size={48} />
        </motion.div>

        <h1 className="text-3xl font-bold text-white mb-2">Đặt hàng thành công! 🎉</h1>
        <p className="text-white/60 mb-8">Cảm ơn bạn đã mua hàng tại MyShop</p>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 text-left space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <span className="text-white/70">Mã đơn hàng</span>
            <span className="text-cyan-400 font-bold text-lg">{createdOrder.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/70">Tổng tiền</span>
            <span className="text-white font-semibold">{formatPrice(createdOrder.total)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/70">Phương thức thanh toán</span>
            <span className="text-white">
              {paymentMethods.find((p) => p.id === createdOrder.paymentMethod)?.name}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/70">Dự kiến giao hàng</span>
            <span className="text-white">
              {shippingProviders.find((s) => s.id === createdOrder.shippingProvider)?.estimatedDays}
            </span>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/orders')}
            className="flex-1 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/20 transition-colors"
          >
            Xem đơn hàng
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/shop')}
            className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-2xl"
          >
            Tiếp tục mua sắm
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <div>
          <h1 className="text-2xl font-bold text-white">Thanh toán</h1>
          <p className="text-white/60 text-sm">{items.length} sản phẩm trong giỏ hàng</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                <MapPin className="text-white" size={20} />
              </div>
              <h2 className="text-lg font-bold text-white">Địa chỉ giao hàng</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Số điện thoại</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Nhập số điện thoại"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Địa chỉ</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Nhập địa chỉ giao hàng đầy đủ"
                  rows={3}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none"
                />
              </div>
            </div>
          </motion.div>

          {/* Shipping Method */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                <Truck className="text-white" size={20} />
              </div>
              <h2 className="text-lg font-bold text-white">Đơn vị vận chuyển</h2>
            </div>

            <div className="space-y-3">
              {shippingProviders.map((provider) => (
                <motion.button
                  key={provider.id}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedShipping(provider.id)}
                  className={`w-full p-4 rounded-2xl border transition-all text-left flex items-center gap-4 ${
                    selectedShipping === provider.id
                      ? 'bg-cyan-500/20 border-cyan-500/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <span className="text-2xl">{provider.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold">{provider.name}</span>
                      <span className="px-2 py-0.5 bg-white/10 rounded-lg text-xs text-white/70">
                        <Clock size={12} className="inline mr-1" />
                        {provider.estimatedDays}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm">{provider.description}</p>
                  </div>
                  <span className="text-cyan-400 font-semibold">{formatPrice(provider.price)}</span>
                  {selectedShipping === provider.id && (
                    <CheckCircle2 className="text-cyan-400" size={20} />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Payment Method */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center">
                <CreditCard className="text-white" size={20} />
              </div>
              <h2 className="text-lg font-bold text-white">Phương thức thanh toán</h2>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map((method) => (
                <motion.button
                  key={method.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`p-4 rounded-2xl border transition-all text-left ${
                    selectedPayment === method.id
                      ? 'bg-rose-500/20 border-rose-500/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-white/70">{method.icon}</span>
                    {selectedPayment === method.id && (
                      <CheckCircle2 className="text-rose-400 ml-auto" size={16} />
                    )}
                  </div>
                  <p className="text-white font-medium text-sm">{method.name}</p>
                  <p className="text-white/50 text-xs">{method.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 sticky top-24">
            <h2 className="text-lg font-bold text-white mb-4">Đơn hàng của bạn</h2>

            {/* Items */}
            <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{item.product.name}</p>
                    <p className="text-white/60 text-xs">x{item.quantity}</p>
                    <p className="text-cyan-400 text-sm font-semibold">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t border-white/10 pt-4 space-y-3">
              <div className="flex justify-between text-white/70">
                <span>Tạm tính</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Phí vận chuyển</span>
                <span>{formatPrice(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-lg pt-3 border-t border-white/10">
                <span>Tổng cộng</span>
                <span className="text-cyan-400">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full mt-6 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white font-bold rounded-2xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-shadow disabled:opacity-50"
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
                `Đặt hàng • ${formatPrice(total)}`
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
