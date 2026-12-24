import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';

import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import ServicesPage from '../pages/public/ServicesPage';
import MenuPage from '../pages/public/MenuPage';
import ContactPage from '../pages/public/ContactPage';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';

import DashboardPage from '../pages/dashboard/DashboardPage';
import CustomerPage from '../pages/dashboard/CustomerPage';
import FoodManagementPage from '../pages/dashboard/FoodManagementPage';
import CategoryPage from '../pages/dashboard/CategoryPage';
import OrderManagementPage from '../pages/dashboard/OrderManagementPage';
import CreateOrderPage from '../pages/dashboard/CreateOrderPage';
import EventPlanningPage from '../pages/dashboard/EventPlanningPage';
import PaymentPage from '../pages/dashboard/PaymentPage';
import ReportsPage from '../pages/dashboard/ReportsPage';
import ProfilePage from '../pages/dashboard/ProfilePage';
import SettingsPage from '../pages/dashboard/SettingsPage';
import NotFoundPage from '../pages/dashboard/NotFoundPage';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) return <LoadingSpinner fullScreen />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Website */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      {/* Auth Pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      {/* Protected Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="orders" element={<OrderManagementPage />} />
        <Route path="create-order" element={<CreateOrderPage />} />
        <Route path="events" element={<EventPlanningPage />} />
        <Route path="payments" element={<PaymentPage />} />
        <Route path="profile" element={<ProfilePage />} />

        <Route
          path="customers"
          element={
            <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
              <CustomerPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="foods"
          element={
            <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
              <FoodManagementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="categories"
          element={
            <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
              <CategoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="reports"
          element={
            <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
              <ReportsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="settings"
          element={
            <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
              <SettingsPage />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;
