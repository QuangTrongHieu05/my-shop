import type { Product, User, Order, CartItem } from '../types';

// ==================== PRODUCTS DATA ====================
export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    price: 34990000,
    originalPrice: 39990000,
    image: 'https://picsum.photos/seed/iphone15/400/400',
    category: 'Điện thoại',
    description: 'Flagship mới nhất từ Apple với chip A17 Pro, camera 48MP và khung Titanium.',
    stock: 50,
    rating: 4.9,
    reviews: 256,
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    price: 31990000,
    originalPrice: 35990000,
    image: 'https://picsum.photos/seed/s24ultra/400/400',
    category: 'Điện thoại',
    description: 'Siêu phẩm Android với S Pen, camera 200MP và AI thông minh.',
    stock: 45,
    rating: 4.8,
    reviews: 189,
  },
  {
    id: '3',
    name: 'MacBook Air M3 13 inch',
    price: 27990000,
    originalPrice: 32990000,
    image: 'https://picsum.photos/seed/macbookm3/400/400',
    category: 'Laptop',
    description: 'Laptop siêu mỏng với chip M3, pin 18 giờ và màn hình Liquid Retina.',
    stock: 30,
    rating: 4.9,
    reviews: 423,
  },
  {
    id: '4',
    name: 'MacBook Pro 14 inch M3 Pro',
    price: 49990000,
    originalPrice: 54990000,
    image: 'https://picsum.photos/seed/macbookpro/400/400',
    category: 'Laptop',
    description: 'Laptop chuyên nghiệp với chip M3 Pro, màn hình XDR và hiệu năng khủng.',
    stock: 20,
    rating: 4.9,
    reviews: 156,
  },
  {
    id: '5',
    name: 'iPad Pro 12.9 inch M2',
    price: 28990000,
    originalPrice: 31990000,
    image: 'https://picsum.photos/seed/ipadpro/400/400',
    category: 'Tablet',
    description: 'Máy tính bảng mạnh mẽ nhất với màn hình Liquid Retina XDR.',
    stock: 35,
    rating: 4.8,
    reviews: 234,
  },
  {
    id: '6',
    name: 'AirPods Pro 2nd Gen',
    price: 5990000,
    originalPrice: 6990000,
    image: 'https://picsum.photos/seed/airpodspro/400/400',
    category: 'Phụ kiện',
    description: 'Tai nghe chống ồn chủ động thế hệ 2 với USB-C và âm thanh không gian.',
    stock: 100,
    rating: 4.7,
    reviews: 567,
  },
  {
    id: '7',
    name: 'Apple Watch Ultra 2',
    price: 21990000,
    originalPrice: 23990000,
    image: 'https://picsum.photos/seed/watchultra/400/400',
    category: 'Đồng hồ',
    description: 'Đồng hồ thông minh cao cấp nhất với GPS 2 băng tần và độ sáng 3000 nit.',
    stock: 25,
    rating: 4.9,
    reviews: 178,
  },
  {
    id: '8',
    name: 'Apple Watch Series 9',
    price: 10990000,
    originalPrice: 12990000,
    image: 'https://picsum.photos/seed/watchs9/400/400',
    category: 'Đồng hồ',
    description: 'Đồng hồ thông minh với chip S9 và Double Tap gesture.',
    stock: 60,
    rating: 4.7,
    reviews: 345,
  },
  {
    id: '9',
    name: 'Sony WH-1000XM5',
    price: 7990000,
    originalPrice: 8990000,
    image: 'https://picsum.photos/seed/sonyxm5/400/400',
    category: 'Phụ kiện',
    description: 'Tai nghe over-ear cao cấp với chống ồn hàng đầu thế giới.',
    stock: 40,
    rating: 4.8,
    reviews: 289,
  },
  {
    id: '10',
    name: 'Samsung Galaxy Tab S9 Ultra',
    price: 27990000,
    originalPrice: 30990000,
    image: 'https://picsum.photos/seed/tabs9/400/400',
    category: 'Tablet',
    description: 'Tablet Android cao cấp với màn hình AMOLED 14.6 inch và S Pen.',
    stock: 28,
    rating: 4.6,
    reviews: 167,
  },
  {
    id: '11',
    name: 'Xiaomi 14 Ultra',
    price: 23990000,
    originalPrice: 26990000,
    image: 'https://picsum.photos/seed/xiaomi14/400/400',
    category: 'Điện thoại',
    description: 'Flagship camera phone với hệ thống Leica Summilux.',
    stock: 55,
    rating: 4.7,
    reviews: 198,
  },
  {
    id: '12',
    name: 'Dell XPS 15 OLED',
    price: 45990000,
    originalPrice: 49990000,
    image: 'https://picsum.photos/seed/dellxps/400/400',
    category: 'Laptop',
    description: 'Laptop Windows cao cấp với màn hình OLED 3.5K tuyệt đẹp.',
    stock: 18,
    rating: 4.6,
    reviews: 134,
  },
  {
    id: '13',
    name: 'Logitech MX Master 3S',
    price: 2490000,
    originalPrice: 2990000,
    image: 'https://picsum.photos/seed/mxmaster/400/400',
    category: 'Phụ kiện',
    description: 'Chuột không dây cao cấp cho công việc chuyên nghiệp.',
    stock: 80,
    rating: 4.8,
    reviews: 456,
  },
  {
    id: '14',
    name: 'Samsung 990 Pro 2TB SSD',
    price: 4990000,
    originalPrice: 5990000,
    image: 'https://picsum.photos/seed/ssd990/400/400',
    category: 'Linh kiện',
    description: 'SSD NVMe Gen 4 với tốc độ đọc 7450MB/s.',
    stock: 90,
    rating: 4.9,
    reviews: 234,
  },
  {
    id: '15',
    name: 'LG UltraFine 27 4K',
    price: 12990000,
    originalPrice: 14990000,
    image: 'https://picsum.photos/seed/lgmonitor/400/400',
    category: 'Màn hình',
    description: 'Màn hình 4K chuyên nghiệp với Thunderbolt 4 và 99% DCI-P3.',
    stock: 22,
    rating: 4.7,
    reviews: 145,
  },
  {
    id: '16',
    name: 'Bàn phím Keychron Q1 Pro',
    price: 4590000,
    originalPrice: 4990000,
    image: 'https://picsum.photos/seed/keychron/400/400',
    category: 'Phụ kiện',
    description: 'Bàn phím cơ không dây cao cấp với gasket mount.',
    stock: 45,
    rating: 4.8,
    reviews: 189,
  },
];

// ==================== CATEGORIES ====================
export const categories = [
  { id: '1', name: 'Điện thoại', icon: '📱', color: 'from-cyan-500 to-blue-500', count: 3 },
  { id: '2', name: 'Laptop', icon: '💻', color: 'from-rose-500 to-pink-500', count: 3 },
  { id: '3', name: 'Tablet', icon: '📱', color: 'from-amber-500 to-orange-500', count: 2 },
  { id: '4', name: 'Phụ kiện', icon: '🎧', color: 'from-indigo-500 to-purple-500', count: 4 },
  { id: '5', name: 'Đồng hồ', icon: '⌚', color: 'from-emerald-500 to-teal-500', count: 2 },
  { id: '6', name: 'Màn hình', icon: '🖥️', color: 'from-fuchsia-500 to-pink-500', count: 1 },
  { id: '7', name: 'Linh kiện', icon: '💾', color: 'from-violet-500 to-purple-500', count: 1 },
];

// ==================== SHIPPING PROVIDERS ====================
export interface ShippingProvider {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
  icon: string;
}

export const shippingProviders: ShippingProvider[] = [
  {
    id: 'express',
    name: 'Hỏa Tốc',
    description: 'Giao hàng trong 2-4 giờ (nội thành)',
    price: 50000,
    estimatedDays: '2-4 giờ',
    icon: '🚀',
  },
  {
    id: 'fast',
    name: 'Nhanh',
    description: 'Giao hàng trong 1-2 ngày',
    price: 30000,
    estimatedDays: '1-2 ngày',
    icon: '⚡',
  },
  {
    id: 'standard',
    name: 'Tiêu Chuẩn',
    description: 'Giao hàng trong 3-5 ngày',
    price: 20000,
    estimatedDays: '3-5 ngày',
    icon: '📦',
  },
  {
    id: 'economy',
    name: 'Tiết Kiệm',
    description: 'Giao hàng trong 5-7 ngày',
    price: 15000,
    estimatedDays: '5-7 ngày',
    icon: '🐢',
  },
];

// ==================== DEMO USERS ====================
export const demoUsers: User[] = [
  {
    id: 'customer-1',
    name: 'Nguyễn Văn An',
    email: 'customer@myshop.com',
    role: 'customer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=customer1',
    phone: '0901234567',
    address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
  },
  {
    id: 'customer-2',
    name: 'Trần Thị Bình',
    email: 'binh@email.com',
    role: 'customer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=customer2',
    phone: '0912345678',
    address: '456 Lê Lợi, Quận 3, TP.HCM',
  },
  {
    id: 'staff-1',
    name: 'Lê Văn Cường',
    email: 'staff@myshop.com',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=staff1',
    phone: '0923456789',
  },
  {
    id: 'staff-2',
    name: 'Phạm Thị Dung',
    email: 'dung@myshop.com',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=staff2',
    phone: '0934567890',
  },
  {
    id: 'manager-1',
    name: 'Hoàng Văn Em',
    email: 'admin@myshop.com',
    role: 'manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager1',
    phone: '0945678901',
  },
];

// ==================== SAMPLE ORDERS ====================
export const sampleOrders: Order[] = [
  {
    id: 'ORD-2025-001',
    customerId: 'customer-1',
    customerName: 'Nguyễn Văn An',
    customerPhone: '0901234567',
    items: [
      { product: products[0], quantity: 1 },
      { product: products[5], quantity: 2 },
    ],
    subtotal: 46970000,
    shippingFee: 30000,
    total: 47000000,
    status: 'pending',
    createdAt: new Date('2025-01-02T08:30:00'),
    updatedAt: new Date('2025-01-02T08:30:00'),
    shippingAddress: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    shippingProvider: 'fast',
    paymentMethod: 'cod',
    trackingNumber: '',
  },
  {
    id: 'ORD-2025-002',
    customerId: 'customer-2',
    customerName: 'Trần Thị Bình',
    customerPhone: '0912345678',
    items: [
      { product: products[2], quantity: 1 },
    ],
    subtotal: 27990000,
    shippingFee: 50000,
    total: 28040000,
    status: 'pending',
    createdAt: new Date('2025-01-02T09:15:00'),
    updatedAt: new Date('2025-01-02T09:15:00'),
    shippingAddress: '456 Lê Lợi, Quận 3, TP.HCM',
    shippingProvider: 'express',
    paymentMethod: 'banking',
    trackingNumber: '',
  },
  {
    id: 'ORD-2025-003',
    customerId: 'customer-1',
    customerName: 'Nguyễn Văn An',
    customerPhone: '0901234567',
    items: [
      { product: products[6], quantity: 1 },
      { product: products[8], quantity: 1 },
    ],
    subtotal: 29980000,
    shippingFee: 20000,
    total: 30000000,
    status: 'confirmed',
    createdAt: new Date('2025-01-01T14:20:00'),
    updatedAt: new Date('2025-01-01T16:30:00'),
    shippingAddress: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    shippingProvider: 'standard',
    paymentMethod: 'cod',
    trackingNumber: 'VN123456789',
  },
  {
    id: 'ORD-2025-004',
    customerId: 'customer-2',
    customerName: 'Trần Thị Bình',
    customerPhone: '0912345678',
    items: [
      { product: products[12], quantity: 2 },
      { product: products[15], quantity: 1 },
    ],
    subtotal: 9570000,
    shippingFee: 15000,
    total: 9585000,
    status: 'shipping',
    createdAt: new Date('2024-12-30T10:00:00'),
    updatedAt: new Date('2024-12-31T09:00:00'),
    shippingAddress: '456 Lê Lợi, Quận 3, TP.HCM',
    shippingProvider: 'economy',
    paymentMethod: 'banking',
    trackingNumber: 'VN987654321',
  },
  {
    id: 'ORD-2024-005',
    customerId: 'customer-1',
    customerName: 'Nguyễn Văn An',
    customerPhone: '0901234567',
    items: [
      { product: products[1], quantity: 1 },
    ],
    subtotal: 31990000,
    shippingFee: 30000,
    total: 32020000,
    status: 'delivered',
    createdAt: new Date('2024-12-25T11:30:00'),
    updatedAt: new Date('2024-12-28T15:00:00'),
    shippingAddress: '123 Nguyễn Huệ, Quận 1, TP.HCM',
    shippingProvider: 'fast',
    paymentMethod: 'cod',
    trackingNumber: 'VN456789123',
  },
  {
    id: 'ORD-2024-006',
    customerId: 'customer-2',
    customerName: 'Trần Thị Bình',
    customerPhone: '0912345678',
    items: [
      { product: products[4], quantity: 1 },
      { product: products[5], quantity: 1 },
    ],
    subtotal: 34980000,
    shippingFee: 20000,
    total: 35000000,
    status: 'delivered',
    createdAt: new Date('2024-12-20T09:00:00'),
    updatedAt: new Date('2024-12-24T14:30:00'),
    shippingAddress: '456 Lê Lợi, Quận 3, TP.HCM',
    shippingProvider: 'standard',
    paymentMethod: 'banking',
    trackingNumber: 'VN789123456',
  },
];

// ==================== REVENUE DATA ====================
export const revenueData = [
  { month: 'T1', revenue: 450000000, orders: 120, profit: 120000000 },
  { month: 'T2', revenue: 520000000, orders: 145, profit: 150000000 },
  { month: 'T3', revenue: 480000000, orders: 130, profit: 135000000 },
  { month: 'T4', revenue: 610000000, orders: 165, profit: 180000000 },
  { month: 'T5', revenue: 550000000, orders: 150, profit: 160000000 },
  { month: 'T6', revenue: 670000000, orders: 180, profit: 200000000 },
  { month: 'T7', revenue: 720000000, orders: 195, profit: 220000000 },
  { month: 'T8', revenue: 690000000, orders: 185, profit: 210000000 },
  { month: 'T9', revenue: 780000000, orders: 210, profit: 240000000 },
  { month: 'T10', revenue: 850000000, orders: 230, profit: 270000000 },
  { month: 'T11', revenue: 920000000, orders: 250, profit: 300000000 },
  { month: 'T12', revenue: 1050000000, orders: 285, profit: 350000000 },
];

// ==================== HELPER FUNCTIONS ====================
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('vi-VN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const generateTrackingNumber = (): string => {
  const prefix = 'VN';
  const random = Math.random().toString(36).substring(2, 11).toUpperCase();
  return `${prefix}${random}`;
};

export const generateOrderId = (): string => {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `ORD-${year}-${random}`;
};
