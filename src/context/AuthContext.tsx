import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  setRole: (role: UserRole) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for each role
const demoUsers: Record<UserRole, User> = {
  customer: {
    id: '1',
    name: 'Nguyễn Văn Khách',
    email: 'customer@myshop.com',
    role: 'customer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=customer',
  },
  staff: {
    id: '2',
    name: 'Trần Thị Nhân Viên',
    email: 'staff@myshop.com',
    role: 'staff',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=staff',
  },
  manager: {
    id: '3',
    name: 'Lê Văn Quản Lý',
    email: 'manager@myshop.com',
    role: 'manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager',
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(demoUsers.customer);

  const setRole = (role: UserRole) => {
    setUser(demoUsers[role]);
  };

  return (
    <AuthContext.Provider value={{ user, setRole, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
