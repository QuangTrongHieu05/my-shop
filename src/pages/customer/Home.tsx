import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShoppingBag, Truck, Shield, Sparkles } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';

// Sample products
const featuredProducts = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 34990000,
    originalPrice: 39990000,
    image: 'https://picsum.photos/seed/product1/400/400',
    category: 'Điện tử',
    description: 'Flagship mới nhất từ Apple',
    stock: 50,
    rating: 4.9,
    reviews: 256,
  },
  {
    id: '2',
    name: 'MacBook Air M3',
    price: 29990000,
    originalPrice: 32990000,
    image: 'https://picsum.photos/seed/product2/400/400',
    category: 'Laptop',
    description: 'Siêu mỏng, siêu nhẹ, siêu mạnh',
    stock: 30,
    rating: 4.8,
    reviews: 189,
  },
  {
    id: '3',
    name: 'AirPods Pro 2',
    price: 5990000,
    originalPrice: 6990000,
    image: 'https://picsum.photos/seed/product3/400/400',
    category: 'Phụ kiện',
    description: 'Chống ồn chủ động thế hệ mới',
    stock: 100,
    rating: 4.7,
    reviews: 423,
  },
  {
    id: '4',
    name: 'Apple Watch Ultra 2',
    price: 21990000,
    originalPrice: 23990000,
    image: 'https://picsum.photos/seed/product4/400/400',
    category: 'Đồng hồ',
    description: 'Đồng hồ thông minh cao cấp',
    stock: 25,
    rating: 4.9,
    reviews: 156,
  },
];

const categories = [
  { name: 'Điện thoại', icon: '📱', color: 'from-cyan-500 to-blue-500' },
  { name: 'Laptop', icon: '💻', color: 'from-rose-500 to-pink-500' },
  { name: 'Tablet', icon: '📱', color: 'from-amber-500 to-orange-500' },
  { name: 'Phụ kiện', icon: '🎧', color: 'from-indigo-500 to-purple-500' },
  { name: 'Đồng hồ', icon: '⌚', color: 'from-emerald-500 to-teal-500' },
  { name: 'Gia dụng', icon: '🏠', color: 'from-fuchsia-500 to-pink-500' },
];

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

export function CustomerHome() {
  const { addItem, setCartOpen } = useCartStore();

  const handleAddToCart = (product: typeof featuredProducts[0]) => {
    addItem(product);
    setCartOpen(true);
  };

  return (
    <div className="space-y-12 pb-24">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 md:p-12"
      >
        {/* Animated background shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -100, 0],
              y: [0, 50, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-4"
            >
              <Sparkles className="text-yellow-300" size={16} />
              <span className="text-white text-sm font-medium">Khuyến mãi đặc biệt</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold text-white mb-4"
            >
              Giảm đến{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                50%
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-white/80 text-lg mb-6 max-w-md"
            >
              Khám phá bộ sưu tập sản phẩm công nghệ mới nhất với ưu đãi cực sốc!
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 font-bold rounded-2xl shadow-lg shadow-white/25 hover:shadow-white/40 transition-shadow"
            >
              Mua sắm ngay
              <ArrowRight size={20} />
            </motion.button>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 bg-white/10 backdrop-blur-sm rounded-3xl overflow-hidden">
              <img
                src="https://picsum.photos/seed/banner/400/400"
                alt="Featured"
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-xl shadow-lg"
            >
              HOT 🔥
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: <Truck size={24} />, title: 'Miễn phí vận chuyển', desc: 'Đơn từ 500K' },
          { icon: <Shield size={24} />, title: 'Bảo hành chính hãng', desc: '12 tháng' },
          { icon: <Star size={24} />, title: 'Sản phẩm chính hãng', desc: '100% authentic' },
          { icon: <ShoppingBag size={24} />, title: 'Đổi trả dễ dàng', desc: 'Trong 30 ngày' },
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center text-white">
              {feature.icon}
            </div>
            <div>
              <p className="text-white font-semibold">{feature.title}</p>
              <p className="text-white/60 text-sm">{feature.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Danh mục sản phẩm</h2>
          <button className="text-cyan-400 hover:underline flex items-center gap-1">
            Xem tất cả <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 bg-gradient-to-br ${category.color} rounded-2xl text-center shadow-lg`}
            >
              <span className="text-3xl mb-2 block">{category.icon}</span>
              <span className="text-white font-medium text-sm">{category.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Sản phẩm nổi bật</h2>
          <button className="text-cyan-400 hover:underline flex items-center gap-1">
            Xem tất cả <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -10 }}
              className="group relative bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20"
            >
              {/* Discount badge */}
              {product.originalPrice && (
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold rounded-lg">
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </div>
              )}

              {/* Product image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAddToCart(product)}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-white text-indigo-600 font-semibold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  Thêm vào giỏ
                </motion.button>
              </div>

              {/* Product info */}
              <div className="p-4">
                <p className="text-cyan-400 text-xs font-medium mb-1">{product.category}</p>
                <h3 className="text-white font-semibold mb-2 truncate">{product.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={14} />
                    <span className="text-white text-sm">{product.rating}</span>
                  </div>
                  <span className="text-white/40">•</span>
                  <span className="text-white/60 text-sm">{product.reviews} đánh giá</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-white/40 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-8 md:p-12 text-center"
      >
        <div className="absolute inset-0">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl"
          />
        </div>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Đăng ký nhận thông báo ưu đãi
          </h2>
          <p className="text-white/80 mb-6 max-w-md mx-auto">
            Nhận ngay voucher 100K cho đơn hàng đầu tiên khi đăng ký email
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email của bạn"
              className="flex-1 px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-orange-600 font-bold rounded-2xl shadow-lg"
            >
              Đăng ký
            </motion.button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
