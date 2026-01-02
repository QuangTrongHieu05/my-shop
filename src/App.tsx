import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import { MainLayout } from './components/layout/MainLayout';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

// Customer Pages
import { CustomerHome } from './pages/customer/Home';
import { ShopPage } from './pages/customer/ShopPage';
import { CheckoutPage } from './pages/customer/CheckoutPage';
import { OrderHistoryPage } from './pages/customer/OrderHistoryPage';
import { PlaceholderPage } from './pages/PlaceholderPage';

// Staff Pages
import { StaffDashboard } from './pages/staff/Dashboard';
import { StaffOrdersPage } from './pages/staff/OrdersPage';
import { StaffInventoryPage } from './pages/staff/InventoryPage';

// Manager Pages
import { ManagerDashboard } from './pages/manager/Dashboard';
import { ProductsPage } from './pages/manager/ProductsPage';
import { StaffPage } from './pages/manager/StaffPage';

// Guest Route - only for non-authenticated users
function GuestRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuthStore();
  
  if (isAuthenticated && user) {
    switch (user.role) {
      case 'staff':
        return <Navigate to="/staff" replace />;
      case 'manager':
        return <Navigate to="/manager" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }
  
  return <>{children}</>;
}

// Protected Route Component
function ProtectedRoute({ 
  children, 
  allowedRoles 
}: { 
  children: React.ReactNode; 
  allowedRoles: string[] 
}) {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();
  
  if (!isAuthenticated || !user) {
    return <Navigate to="/login/customer" state={{ from: location }} replace />;
  }
  
  if (!allowedRoles.includes(user.role)) {
    switch (user.role) {
      case 'staff':
        return <Navigate to="/staff" replace />;
      case 'manager':
        return <Navigate to="/manager" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }
  
  return <>{children}</>;
}

// Main Routes Component - routes inside MainLayout
function MainRoutes() {
  const { user } = useAuthStore();
  
  const getHomeRoute = () => {
    if (!user) return <CustomerHome />;
    
    switch (user.role) {
      case 'staff':
        return <Navigate to="/staff" replace />;
      case 'manager':
        return <Navigate to="/manager" replace />;
      default:
        return <CustomerHome />;
    }
  };

  return (
    <Routes>
      {/* Home - redirects based on role */}
      <Route path="/" element={getHomeRoute()} />
      
      {/* Customer Routes */}
      <Route path="/shop" element={<ShopPage />} />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <CheckoutPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <OrderHistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <PlaceholderPage title="Tài khoản" description="Quản lý thông tin cá nhân" />
          </ProtectedRoute>
        }
      />
      
      {/* Staff Routes */}
      <Route
        path="/staff"
        element={
          <ProtectedRoute allowedRoles={['staff']}>
            <StaffDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/orders"
        element={
          <ProtectedRoute allowedRoles={['staff']}>
            <StaffOrdersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/inventory"
        element={
          <ProtectedRoute allowedRoles={['staff']}>
            <StaffInventoryPage />
          </ProtectedRoute>
        }
      />
      
      {/* Manager Routes */}
      <Route
        path="/manager"
        element={
          <ProtectedRoute allowedRoles={['manager']}>
            <ManagerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manager/products"
        element={
          <ProtectedRoute allowedRoles={['manager']}>
            <ProductsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manager/orders"
        element={
          <ProtectedRoute allowedRoles={['manager']}>
            <StaffOrdersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manager/staff"
        element={
          <ProtectedRoute allowedRoles={['manager']}>
            <StaffPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/manager/settings"
        element={
          <ProtectedRoute allowedRoles={['manager']}>
            <PlaceholderPage title="Cài đặt" description="Cấu hình hệ thống và cửa hàng" />
          </ProtectedRoute>
        }
      />
      
      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// Main App Component
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes - outside MainLayout */}
        <Route
          path="/login/customer"
          element={
            <GuestRoute>
              <LoginPage role="customer" />
            </GuestRoute>
          }
        />
        <Route
          path="/login/staff"
          element={
            <GuestRoute>
              <LoginPage role="staff" />
            </GuestRoute>
          }
        />
        <Route
          path="/login/admin"
          element={
            <GuestRoute>
              <LoginPage role="manager" />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <RegisterPage />
            </GuestRoute>
          }
        />
        
        {/* Main App Routes - inside MainLayout */}
        <Route
          path="/*"
          element={
            <MainLayout>
              <MainRoutes />
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;