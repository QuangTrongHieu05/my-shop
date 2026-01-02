// User roles
export type UserRole = 'customer' | 'staff' | 'manager';

// User interface
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  address?: string;
}

// Product interface
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  rating: number;
  reviews: number;
}

// Cart item interface
export interface CartItem {
  product: Product;
  quantity: number;
}

// Order status
export type OrderStatus = 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';

// Payment method
export type PaymentMethod = 'cod' | 'banking' | 'momo' | 'zalopay';

// Order interface
export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  createdAt: Date;
  updatedAt: Date;
  shippingAddress: string;
  shippingProvider: string;
  paymentMethod: PaymentMethod | string;
  trackingNumber: string;
}

// Revenue data for charts
export interface RevenueData {
  month: string;
  revenue: number;
  orders: number;
  profit: number;
}

// Navigation item
export interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  roles: UserRole[];
}
