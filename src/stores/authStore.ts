import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '../types';
import { demoUsers } from '../data/mockData';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<{ success: boolean; message: string }>;
  register: (name: string, email: string, password: string, phone: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  switchRole: (role: UserRole) => void; // For demo purposes
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string, role: UserRole) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Find user by email and role
        const user = demoUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
        );

        if (user) {
          // In real app, we would verify password
          set({ user, isAuthenticated: true });
          return { success: true, message: 'Đăng nhập thành công!' };
        }

        // Demo: Accept any password for demo accounts
        const demoEmails: Record<UserRole, string> = {
          customer: 'customer@myshop.com',
          staff: 'staff@myshop.com',
          manager: 'admin@myshop.com',
        };

        if (email.toLowerCase() === demoEmails[role].toLowerCase()) {
          const demoUser = demoUsers.find((u) => u.role === role);
          if (demoUser) {
            set({ user: demoUser, isAuthenticated: true });
            return { success: true, message: 'Đăng nhập thành công!' };
          }
        }

        return { success: false, message: 'Email hoặc mật khẩu không đúng!' };
      },

      register: async (name: string, email: string, _password: string, phone: string) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Check if email already exists
        const existingUser = demoUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        if (existingUser) {
          return { success: false, message: 'Email đã được sử dụng!' };
        }

        // Create new customer user
        const newUser: User = {
          id: `customer-${Date.now()}`,
          name,
          email,
          role: 'customer',
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          phone,
        };

        set({ user: newUser, isAuthenticated: true });
        return { success: true, message: 'Đăng ký thành công!' };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      switchRole: (role: UserRole) => {
        const demoUser = demoUsers.find((u) => u.role === role);
        if (demoUser) {
          set({ user: demoUser, isAuthenticated: true });
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
