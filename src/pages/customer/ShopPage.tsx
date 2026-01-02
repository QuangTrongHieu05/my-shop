import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Star, ShoppingCart, X, ChevronDown } from 'lucide-react';
import { products, categories, formatPrice } from '../../data/mockData';
import { useCartStore } from '../../stores/cartStore';
import type { Product } from '../../types';

export function ShopPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000000]);
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

  const { addItem, setCartOpen } = useCartStore();

  const handleAddToCart = (product: Product) => {
    addItem(product);
    setCartOpen(true);
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price filter
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, priceRange, sortBy]);

  const priceRanges = [
    { label: 'Tất cả', value: [0, 100000000] as [number, number] },
    { label: 'Dưới 5 triệu', value: [0, 5000000] as [number, number] },
    { label: '5 - 15 triệu', value: [5000000, 15000000] as [number, number] },
    { label: '15 - 30 triệu', value: [15000000, 30000000] as [number, number] },
    { label: 'Trên 30 triệu', value: [30000000, 100000000] as [number, number] },
  ];

  return (
    <div className="pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">Cửa hàng 🛍️</h1>
        <p className="text-white/60">Khám phá {products.length} sản phẩm công nghệ hàng đầu</p>
      </motion.div>

      {/* Search & Filter Bar */}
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
            placeholder="Tìm kiếm sản phẩm..."
            className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Filter toggle (mobile) */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden flex items-center gap-2 px-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-white"
        >
          <SlidersHorizontal size={20} />
          Bộ lọc
        </button>

        {/* Sort */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none px-4 py-3 pr-10 bg-white/10 border border-white/20 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 cursor-pointer"
          >
            <option value="default" className="bg-slate-800">Mặc định</option>
            <option value="price-asc" className="bg-slate-800">Giá: Thấp → Cao</option>
            <option value="price-desc" className="bg-slate-800">Giá: Cao → Thấp</option>
            <option value="rating" className="bg-slate-800">Đánh giá cao nhất</option>
            <option value="reviews" className="bg-slate-800">Nhiều đánh giá nhất</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" size={18} />
        </div>
      </motion.div>

      <div className="flex gap-6">
        {/* Filters Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}
        >
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 sticky top-24 space-y-6">
            {/* Categories */}
            <div>
              <h3 className="text-white font-semibold mb-3">Danh mục</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-3 py-2 rounded-xl transition-colors ${
                    !selectedCategory
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'text-white/70 hover:bg-white/10'
                  }`}
                >
                  Tất cả ({products.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center gap-2 ${
                      selectedCategory === cat.name
                        ? 'bg-cyan-500/20 text-cyan-400'
                        : 'text-white/70 hover:bg-white/10'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                    <span className="ml-auto text-white/50 text-sm">
                      ({products.filter((p) => p.category === cat.name).length})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-white font-semibold mb-3">Khoảng giá</h3>
              <div className="space-y-2">
                {priceRanges.map((range) => (
                  <button
                    key={range.label}
                    onClick={() => setPriceRange(range.value)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-colors ${
                      priceRange[0] === range.value[0] && priceRange[1] === range.value[1]
                        ? 'bg-rose-500/20 text-rose-400'
                        : 'text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                setSelectedCategory(null);
                setPriceRange([0, 100000000]);
                setSearchQuery('');
                setSortBy('default');
              }}
              className="w-full py-2 border border-white/20 text-white/70 hover:text-white hover:border-white/40 rounded-xl transition-colors"
            >
              Xóa bộ lọc
            </button>
          </div>
        </motion.aside>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Results count */}
          <p className="text-white/60 mb-4">
            Hiển thị {filteredProducts.length} sản phẩm
            {selectedCategory && ` trong "${selectedCategory}"`}
          </p>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-white/30" size={40} />
              </div>
              <p className="text-white/60">Không tìm thấy sản phẩm phù hợp</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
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
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleAddToCart(product)}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2.5 bg-white text-indigo-600 font-semibold rounded-xl opacity-0 group-hover:opacity-100 transition-opacity shadow-lg flex items-center gap-2"
                    >
                      <ShoppingCart size={18} />
                      Thêm vào giỏ
                    </motion.button>
                  </div>

                  {/* Product info */}
                  <div className="p-4">
                    <p className="text-cyan-400 text-xs font-medium mb-1">{product.category}</p>
                    <h3 className="text-white font-semibold mb-2 line-clamp-2 min-h-[3rem]">
                      {product.name}
                    </h3>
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
                    {product.stock < 10 && (
                      <p className="text-amber-400 text-xs mt-2">Chỉ còn {product.stock} sản phẩm</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
