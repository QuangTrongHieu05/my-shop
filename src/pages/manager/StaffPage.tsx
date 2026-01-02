import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Users,
  Mail,
  Phone,
  Shield,
  ShieldCheck,
  User,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import type { UserRole } from '../../types';

interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  status: 'active' | 'inactive';
  createdAt: Date;
}

interface StaffFormData {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  password: string;
  status: 'active' | 'inactive';
}

const initialStaff: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@myshop.com',
    phone: '0901234567',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=staff1',
    status: 'active',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'staff-2',
    name: 'Trần Thị B',
    email: 'tranthib@myshop.com',
    phone: '0912345678',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=staff2',
    status: 'active',
    createdAt: new Date('2024-02-20'),
  },
  {
    id: 'staff-3',
    name: 'Lê Văn C',
    email: 'levanc@myshop.com',
    phone: '0923456789',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=staff3',
    status: 'inactive',
    createdAt: new Date('2024-03-10'),
  },
  {
    id: 'manager-1',
    name: 'Hoàng Văn Em',
    email: 'manager@myshop.com',
    phone: '0934567890',
    role: 'manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager1',
    status: 'active',
    createdAt: new Date('2023-06-01'),
  },
];

const emptyForm: StaffFormData = {
  name: '',
  email: '',
  phone: '',
  role: 'staff',
  password: '',
  status: 'active',
};

const roleConfig: Record<UserRole, { label: string; icon: React.ReactNode; color: string }> = {
  customer: { label: 'Khách hàng', icon: <User size={16} />, color: 'bg-cyan-500/20 text-cyan-400' },
  staff: { label: 'Nhân viên', icon: <Shield size={16} />, color: 'bg-amber-500/20 text-amber-400' },
  manager: { label: 'Quản lý', icon: <ShieldCheck size={16} />, color: 'bg-rose-500/20 text-rose-400' },
};

export function StaffPage() {
  const [staffList, setStaffList] = useState<StaffMember[]>(initialStaff);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<UserRole | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);
  const [formData, setFormData] = useState<StaffFormData>(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filteredStaff = staffList.filter((staff) => {
    const matchesSearch =
      staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.phone.includes(searchQuery);
    const matchesRole = filterRole === 'all' || staff.role === filterRole;
    const matchesStatus = filterStatus === 'all' || staff.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleOpenModal = (staff?: StaffMember) => {
    if (staff) {
      setEditingStaff(staff);
      setFormData({
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        role: staff.role,
        password: '',
        status: staff.status,
      });
    } else {
      setEditingStaff(null);
      setFormData(emptyForm);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStaff(null);
    setFormData(emptyForm);
    setShowPassword(false);
  };

  const handleSave = () => {
    if (!formData.name || !formData.email || !formData.phone) return;
    if (!editingStaff && !formData.password) return;

    if (editingStaff) {
      setStaffList((prev) =>
        prev.map((s) =>
          s.id === editingStaff.id
            ? {
                ...s,
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                role: formData.role,
                status: formData.status,
              }
            : s
        )
      );
    } else {
      const newStaff: StaffMember = {
        id: `staff-${Date.now()}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
        status: formData.status,
        createdAt: new Date(),
      };
      setStaffList((prev) => [newStaff, ...prev]);
    }
    handleCloseModal();
  };

  const handleDelete = (staffId: string) => {
    setStaffList((prev) => prev.filter((s) => s.id !== staffId));
    setDeleteConfirm(null);
  };

  const handleToggleStatus = (staffId: string) => {
    setStaffList((prev) =>
      prev.map((s) =>
        s.id === staffId ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s
      )
    );
  };

  const activeCount = staffList.filter((s) => s.status === 'active').length;
  const staffCount = staffList.filter((s) => s.role === 'staff').length;
  const managerCount = staffList.filter((s) => s.role === 'manager').length;

  return (
    <div className="pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Quản lý nhân sự 👥</h1>
          <p className="text-white/60">Quản lý tài khoản nhân viên và phân quyền</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg shadow-rose-500/25"
        >
          <Plus size={20} />
          Thêm nhân viên
        </motion.button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Tổng nhân sự', value: staffList.length, color: 'from-indigo-500 to-purple-500', icon: <Users size={20} /> },
          { label: 'Đang hoạt động', value: activeCount, color: 'from-emerald-500 to-teal-500', icon: <CheckCircle2 size={20} /> },
          { label: 'Nhân viên', value: staffCount, color: 'from-amber-500 to-orange-500', icon: <Shield size={20} /> },
          { label: 'Quản lý', value: managerCount, color: 'from-rose-500 to-pink-500', icon: <ShieldCheck size={20} /> },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên, email, SĐT..."
            className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
          />
        </div>
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value as UserRole | 'all')}
          className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50 min-w-[150px]"
        >
          <option value="all" className="bg-slate-800">Tất cả vai trò</option>
          <option value="staff" className="bg-slate-800">Nhân viên</option>
          <option value="manager" className="bg-slate-800">Quản lý</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'inactive')}
          className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50 min-w-[150px]"
        >
          <option value="all" className="bg-slate-800">Tất cả trạng thái</option>
          <option value="active" className="bg-slate-800">Đang hoạt động</option>
          <option value="inactive" className="bg-slate-800">Đã khóa</option>
        </select>
      </div>

      {/* Staff List */}
      <div className="space-y-4">
        {filteredStaff.length === 0 ? (
          <div className="text-center py-12 bg-white/5 rounded-2xl">
            <Users className="mx-auto text-white/30 mb-4" size={48} />
            <p className="text-white/60">Không tìm thấy nhân viên nào</p>
          </div>
        ) : (
          filteredStaff.map((staff, index) => {
            const role = roleConfig[staff.role];
            return (
              <motion.div
                key={staff.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4 md:p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Avatar & Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative">
                      <img
                        src={staff.avatar}
                        alt={staff.name}
                        className="w-14 h-14 rounded-xl object-cover bg-white/10"
                      />
                      <div
                        className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-800 ${
                          staff.status === 'active' ? 'bg-emerald-500' : 'bg-gray-500'
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-white font-semibold truncate">{staff.name}</h3>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${role.color}`}>
                          {role.icon}
                          {role.label}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
                        <span className="flex items-center gap-1">
                          <Mail size={14} />
                          {staff.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone size={14} />
                          {staff.phone}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status & Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleStatus(staff.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        staff.status === 'active'
                          ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                          : 'bg-gray-500/20 text-gray-400 hover:bg-gray-500/30'
                      }`}
                    >
                      {staff.status === 'active' ? 'Hoạt động' : 'Đã khóa'}
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleOpenModal(staff)}
                      className="p-2 bg-cyan-500/20 hover:bg-cyan-500/30 rounded-xl text-cyan-400 transition-colors"
                    >
                      <Edit2 size={18} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setDeleteConfirm(staff.id)}
                      className="p-2 bg-rose-500/20 hover:bg-rose-500/30 rounded-xl text-rose-400 transition-colors"
                    >
                      <Trash2 size={18} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-lg bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl border border-white/20 shadow-2xl z-50 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  {editingStaff ? 'Sửa thông tin nhân viên' : 'Thêm nhân viên mới'}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Họ và tên *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={18} />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nhập họ và tên"
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 text-sm mb-2">Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={18} />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@myshop.com"
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 text-sm mb-2">Số điện thoại *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={18} />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0901234567"
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Vai trò *</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                    >
                      <option value="staff" className="bg-slate-800">Nhân viên</option>
                      <option value="manager" className="bg-slate-800">Quản lý</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Trạng thái</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                    >
                      <option value="active" className="bg-slate-800">Hoạt động</option>
                      <option value="inactive" className="bg-slate-800">Khóa</option>
                    </select>
                  </div>
                </div>

                {!editingStaff && (
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Mật khẩu *</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={18} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="Nhập mật khẩu"
                        className="w-full pl-10 pr-12 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                )}

                {editingStaff && (
                  <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
                    <p className="text-amber-400 text-sm">
                      💡 Để đổi mật khẩu nhân viên, vui lòng sử dụng chức năng "Đặt lại mật khẩu" riêng.
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-white/10 flex gap-3">
                <button
                  onClick={handleCloseModal}
                  className="flex-1 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
                >
                  Hủy
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  disabled={!formData.name || !formData.email || !formData.phone || (!editingStaff && !formData.password)}
                  className="flex-1 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {editingStaff ? 'Cập nhật' : 'Tạo tài khoản'}
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteConfirm(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl border border-white/20 shadow-2xl z-50 p-6"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="text-rose-400" size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Xác nhận xóa?</h3>
                <p className="text-white/60 mb-6">
                  Bạn có chắc chắn muốn xóa nhân viên này? Tài khoản sẽ bị xóa vĩnh viễn.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="flex-1 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={() => handleDelete(deleteConfirm)}
                    className="flex-1 py-3 bg-gradient-to-r from-rose-500 to-red-500 text-white font-semibold rounded-xl"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
