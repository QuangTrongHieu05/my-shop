import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import { demoUsers } from '../data/mockData';

export interface StaffMember extends User {
  role: 'staff' | 'manager';
  joinedAt: Date;
  status: 'active' | 'inactive';
  salary?: number;
  department?: string;
}

interface StaffStore {
  staffMembers: StaffMember[];
  addStaff: (staff: Omit<StaffMember, 'id' | 'joinedAt'>) => void;
  updateStaff: (id: string, updates: Partial<StaffMember>) => void;
  deleteStaff: (id: string) => void;
  toggleStatus: (id: string) => void;
}

// Initialize staff from demo users
const initialStaff: StaffMember[] = demoUsers
  .filter((u) => u.role === 'staff' || u.role === 'manager')
  .map((u) => ({
    ...u,
    role: u.role as 'staff' | 'manager',
    joinedAt: new Date('2024-01-15'),
    status: 'active' as const,
    salary: u.role === 'manager' ? 25000000 : 15000000,
    department: u.role === 'manager' ? 'Quản lý' : 'Bán hàng',
  }));

export const useStaffStore = create<StaffStore>()(
  persist(
    (set) => ({
      staffMembers: initialStaff,

      addStaff: (staffData) => {
        const newStaff: StaffMember = {
          ...staffData,
          id: `staff-${Date.now()}`,
          joinedAt: new Date(),
        };
        set((state) => ({
          staffMembers: [...state.staffMembers, newStaff],
        }));
      },

      updateStaff: (id, updates) => {
        set((state) => ({
          staffMembers: state.staffMembers.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        }));
      },

      deleteStaff: (id) => {
        set((state) => ({
          staffMembers: state.staffMembers.filter((s) => s.id !== id),
        }));
      },

      toggleStatus: (id) => {
        set((state) => ({
          staffMembers: state.staffMembers.map((s) =>
            s.id === id
              ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' }
              : s
          ),
        }));
      },
    }),
    {
      name: 'staff-storage',
    }
  )
);
