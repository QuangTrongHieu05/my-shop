import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Search,
  Filter,
  ChevronDown,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Edit3,
  Save,
  X,
  TrendingUp,
  TrendingDown,
  Box,
  BarChart3,
  Plus,
  Trash2,
} from 'lucide-react';
import { useProductStore } from '../../stores/productStore';
import { formatPrice, categories as categoryList } from '../../data/mockData';
import type { Product } from '../../types';

// Stock status configuration
const getStockStatus = (stock: number) => {
  if (stock === 0) {
    return {
      label: 'Hết hàng',
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/20',
      icon: <XCircle size={16} />,
    };
  }
  if (stock < 10) {
    return {
      label: 'Sắp hết',
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/20',
      icon: <AlertTriangle size={16} />,
    };
  }
  if (stock < 30) {
    return {
      label: 'Tồn kho thấp',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      icon: <TrendingDown size={16} />,
    };
  }
  return {
    label: 'Còn hàng',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/20',
    icon: <CheckCircle2 size={16} />,
  };
};

// Categories from products
const categories = ['Tất cả', ...categoryList.map((c) => c.name)];

// Empty product template
const emptyProduct: Omit<Product, 'id'> = {
  name: '',
  price: 0,
  originalPrice: 0,
  image: 'https://picsum.photos/seed/new/400/400',
  category: 'Điện thoại',
  description: '',
  stock: 0,
  rating: 5,
  reviews: 0,
};

export function StaffInventoryPage() {
  const { products: inventory, updateStock, addProduct, updateProduct, deleteProduct } = useProductStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all');
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [editStock, setEditStock] = useState<number>(0);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  
  // Modal states for add/edit/delete
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProductForEdit, setSelectedProductForEdit] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Omit<Product, 'id'>>(emptyProduct);

  // Filter products
  const filteredProducts = inventory.filter((product) => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (
        !product.name.toLowerCase().includes(query) &&
        !product.id.toLowerCase().includes(query)
      ) {
        return false;
      }
    }

    // Category filter
    if (selectedCategory !== 'Tất cả' && product.category !== selectedCategory) {
      return false;
    }

    // Stock filter
    if (stockFilter === 'low' && product.stock >= 10) return false;
    if (stockFilter === 'out' && product.stock !== 0) return false;

    return true;
  });

  // Statistics
  const totalProducts = inventory.length;
  const outOfStock = inventory.filter((p) => p.stock === 0).length;
  const lowStock = inventory.filter((p) => p.stock > 0 && p.stock < 10).length;
  const totalValue = inventory.reduce((sum, p) => sum + p.price * p.stock, 0);

  const handleStartEdit = (product: Product) => {
    setEditingProduct(product.id);
    setEditStock(product.stock);
  };

  const handleSaveEdit = (productId: string) => {
    updateStock(productId, editStock);
    setEditingProduct(null);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setEditStock(0);
  };

  // Product CRUD handlers
  const handleOpenAddModal = () => {
    setFormData(emptyProduct);
    setShowAddModal(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setSelectedProductForEdit(product);
    setFormData({
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice || 0,
      image: product.image,
      category: product.category,
      description: product.description,
      stock: product.stock,
      rating: product.rating,
      reviews: product.reviews,
    });
    setShowEditModal(true);
  };

  const handleOpenDeleteModal = (product: Product) => {
    setSelectedProductForEdit(product);
    setShowDeleteModal(true);
  };

  const handleSaveAdd = () => {
    addProduct(formData);
    setShowAddModal(false);
    setFormData(emptyProduct);
  };

  const handleSaveEditProduct = () => {
    if (selectedProductForEdit) {
      updateProduct(selectedProductForEdit.id, formData);
      setShowEditModal(false);
      setSelectedProductForEdit(null);
    }
  };

  const handleConfirmDelete = () => {
    if (selectedProductForEdit) {
      deleteProduct(selectedProductForEdit.id);
      setShowDeleteModal(false);
      setSelectedProductForEdit(null);
    }
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Quản lý kho 📦</h1>
          <p className="text-white/60">Cập nhật số lượng và theo dõi tình trạng sản phẩm</p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:opacity-90 transition-opacity"
        >
          <Plus size={20} />
          Thêm sản phẩm
        </button>
      </motion.div>

      {/* Statistics Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-xl">
              <Box className="text-indigo-400" size={20} />
            </div>
            <div>
              <p className="text-white/60 text-sm">Tổng sản phẩm</p>
              <p className="text-xl font-bold text-white">{totalProducts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-rose-500/20 rounded-xl">
              <XCircle className="text-rose-400" size={20} />
            </div>
            <div>
              <p className="text-white/60 text-sm">Hết hàng</p>
              <p className="text-xl font-bold text-rose-400">{outOfStock}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 rounded-xl">
              <AlertTriangle className="text-amber-400" size={20} />
            </div>
            <div>
              <p className="text-white/60 text-sm">Sắp hết</p>
              <p className="text-xl font-bold text-amber-400">{lowStock}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 rounded-xl">
              <BarChart3 className="text-emerald-400" size={20} />
            </div>
            <div>
              <p className="text-white/60 text-sm">Giá trị tồn kho</p>
              <p className="text-lg font-bold text-emerald-400">
                {formatPrice(totalValue).replace('₫', '')}
                <span className="text-sm">₫</span>
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col lg:flex-row gap-4 mb-6"
      >
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm theo tên hoặc mã..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50 transition-colors"
          />
        </div>

        {/* Category Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
            className="flex items-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors min-w-[160px] justify-between"
          >
            <span className="flex items-center gap-2">
              <Filter size={18} />
              {selectedCategory}
            </span>
            <ChevronDown
              size={18}
              className={`transition-transform ${showCategoryDropdown ? 'rotate-180' : ''}`}
            />
          </button>

          <AnimatePresence>
            {showCategoryDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-white/10 rounded-xl overflow-hidden z-20"
              >
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setShowCategoryDropdown(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-white/10 transition-colors ${
                      selectedCategory === category ? 'bg-orange-500/20 text-orange-400' : 'text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stock Filter Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setStockFilter('all')}
            className={`px-4 py-3 rounded-xl transition-colors ${
              stockFilter === 'all'
                ? 'bg-orange-500 text-white'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setStockFilter('low')}
            className={`px-4 py-3 rounded-xl transition-colors flex items-center gap-2 ${
              stockFilter === 'low'
                ? 'bg-amber-500 text-white'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            <TrendingDown size={16} />
            Tồn kho thấp
          </button>
          <button
            onClick={() => setStockFilter('out')}
            className={`px-4 py-3 rounded-xl transition-colors flex items-center gap-2 ${
              stockFilter === 'out'
                ? 'bg-rose-500 text-white'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            <XCircle size={16} />
            Hết hàng
          </button>
        </div>
      </motion.div>

      {/* Product List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden"
      >
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-white/5">
          <div className="col-span-1 text-white/60 text-sm font-medium">Mã SP</div>
          <div className="col-span-4 text-white/60 text-sm font-medium">Sản phẩm</div>
          <div className="col-span-2 text-white/60 text-sm font-medium">Danh mục</div>
          <div className="col-span-2 text-white/60 text-sm font-medium text-center">Số lượng</div>
          <div className="col-span-2 text-white/60 text-sm font-medium text-center">Trạng thái</div>
          <div className="col-span-1 text-white/60 text-sm font-medium text-center">Thao tác</div>
        </div>

        {/* Product Rows */}
        <div className="divide-y divide-white/5">
          <AnimatePresence>
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 text-center text-white/40"
              >
                <Package size={48} className="mx-auto mb-4 opacity-50" />
                <p>Không tìm thấy sản phẩm nào</p>
              </motion.div>
            ) : (
              filteredProducts.map((product, index) => {
                const stockStatus = getStockStatus(product.stock);
                const isEditing = editingProduct === product.id;

                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors"
                  >
                    {/* Product ID */}
                    <div className="col-span-1">
                      <span className="text-white/40 text-sm">#{product.id}</span>
                    </div>

                    {/* Product Info */}
                    <div className="col-span-4 flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="text-white font-medium truncate">{product.name}</p>
                        <p className="text-white/40 text-sm">{formatPrice(product.price)}</p>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="col-span-2">
                      <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-white/80">
                        {product.category}
                      </span>
                    </div>

                    {/* Stock Quantity */}
                    <div className="col-span-2 text-center">
                      {isEditing ? (
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setEditStock(Math.max(0, editStock - 1))}
                            className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            value={editStock}
                            onChange={(e) => setEditStock(Math.max(0, parseInt(e.target.value) || 0))}
                            className="w-16 text-center bg-white/10 border border-orange-500/50 rounded-lg py-1 text-white focus:outline-none"
                          />
                          <button
                            onClick={() => setEditStock(editStock + 1)}
                            className="w-8 h-8 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <span className={`text-lg font-semibold ${product.stock === 0 ? 'text-rose-400' : product.stock < 10 ? 'text-amber-400' : 'text-white'}`}>
                          {product.stock}
                        </span>
                      )}
                    </div>

                    {/* Status */}
                    <div className="col-span-2 flex justify-center">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm ${stockStatus.bgColor} ${stockStatus.color}`}
                      >
                        {stockStatus.icon}
                        {stockStatus.label}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="col-span-1 flex justify-center gap-1">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => handleSaveEdit(product.id)}
                            className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors"
                            title="Lưu"
                          >
                            <Save size={16} />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="p-2 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-colors"
                            title="Hủy"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleStartEdit(product)}
                            className="p-2 rounded-lg bg-white/10 text-white/60 hover:bg-orange-500/20 hover:text-orange-400 transition-colors"
                            title="Cập nhật số lượng"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            onClick={() => handleOpenEditModal(product)}
                            className="p-2 rounded-lg bg-white/10 text-white/60 hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors"
                            title="Sửa sản phẩm"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            onClick={() => handleOpenDeleteModal(product)}
                            className="p-2 rounded-lg bg-white/10 text-white/60 hover:bg-rose-500/20 hover:text-rose-400 transition-colors"
                            title="Xóa sản phẩm"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 text-center text-white/40 text-sm"
      >
        Hiển thị {filteredProducts.length} / {inventory.length} sản phẩm
      </motion.div>

      {/* Add/Edit Product Modal */}
      <AnimatePresence>
        {(showAddModal || showEditModal) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => {
              setShowAddModal(false);
              setShowEditModal(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-800 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  {showAddModal ? 'Thêm sản phẩm mới' : 'Chỉnh sửa sản phẩm'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setShowEditModal(false);
                  }}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="text-white/60" size={20} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-white/60 text-sm mb-2">Tên sản phẩm *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50"
                    placeholder="Nhập tên sản phẩm"
                  />
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2">Giá bán *</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2">Giá gốc</label>
                  <input
                    type="number"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2">Danh mục *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500/50"
                  >
                    {categoryList.map((cat) => (
                      <option key={cat.id} value={cat.name} className="bg-slate-800">
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-white/60 text-sm mb-2">Số lượng tồn kho *</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50"
                    placeholder="0"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-white/60 text-sm mb-2">URL hình ảnh</label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50"
                      placeholder="https://..."
                    />
                    {formData.image && (
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-white/60 text-sm mb-2">Mô tả</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-orange-500/50 resize-none"
                    placeholder="Mô tả sản phẩm..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setShowEditModal(false);
                  }}
                  className="flex-1 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={showAddModal ? handleSaveAdd : handleSaveEditProduct}
                  disabled={!formData.name || !formData.price}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Lưu
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && selectedProductForEdit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-800 rounded-2xl p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="text-rose-400" size={32} />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Xóa sản phẩm?</h2>
                <p className="text-white/60 mb-2">
                  Bạn có chắc muốn xóa sản phẩm này?
                </p>
                <p className="text-white font-medium mb-6">{selectedProductForEdit.name}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="flex-1 py-3 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-colors"
                >
                  Xóa
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
