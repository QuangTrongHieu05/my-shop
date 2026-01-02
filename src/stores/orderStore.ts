import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order, OrderStatus, CartItem } from '../types';
import { sampleOrders, generateOrderId, generateTrackingNumber, shippingProviders } from '../data/mockData';

interface OrderState {
  orders: Order[];
  createOrder: (orderData: {
    customerId: string;
    customerName: string;
    customerPhone: string;
    items: CartItem[];
    shippingAddress: string;
    shippingProvider: string;
    paymentMethod: string;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrdersByCustomer: (customerId: string) => Order[];
  getOrdersByStatus: (status: OrderStatus) => Order[];
  getPendingOrders: () => Order[];
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: sampleOrders,

      createOrder: (orderData) => {
        const shipping = shippingProviders.find(
          (s) => s.id === orderData.shippingProvider
        );
        const shippingFee = shipping?.price || 20000;

        const subtotal = orderData.items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );

        const newOrder: Order = {
          id: generateOrderId(),
          customerId: orderData.customerId,
          customerName: orderData.customerName,
          customerPhone: orderData.customerPhone,
          items: orderData.items,
          subtotal,
          shippingFee,
          total: subtotal + shippingFee,
          status: 'pending',
          createdAt: new Date(),
          updatedAt: new Date(),
          shippingAddress: orderData.shippingAddress,
          shippingProvider: orderData.shippingProvider,
          paymentMethod: orderData.paymentMethod,
          trackingNumber: '',
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));

        return newOrder;
      },

      updateOrderStatus: (orderId: string, status: OrderStatus) => {
        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id === orderId) {
              const updates: Partial<Order> = {
                status,
                updatedAt: new Date(),
              };

              // Generate tracking number when confirming order
              if (status === 'confirmed' && !order.trackingNumber) {
                updates.trackingNumber = generateTrackingNumber();
              }

              return { ...order, ...updates };
            }
            return order;
          }),
        }));
      },

      getOrdersByCustomer: (customerId: string) => {
        return get().orders.filter((order) => order.customerId === customerId);
      },

      getOrdersByStatus: (status: OrderStatus) => {
        return get().orders.filter((order) => order.status === status);
      },

      getPendingOrders: () => {
        return get().orders.filter((order) => order.status === 'pending');
      },
    }),
    {
      name: 'order-storage',
    }
  )
);
