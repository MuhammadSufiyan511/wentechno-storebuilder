import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { AdminLayout } from '@/pages/admin/AdminLayout';
import { AdminOverview } from '@/pages/admin/AdminOverview';
import { AdminProducts } from '@/pages/admin/AdminProducts';
import { AdminOrders } from '@/pages/admin/AdminOrders';
import { AdminCustomers } from '@/pages/admin/AdminCustomers';
import { AdminTheme } from '@/pages/admin/AdminTheme';
import { AdminBilling } from '@/pages/admin/AdminBilling';
import { AdminSettings } from '@/pages/admin/AdminSettings';
import { LandingHome } from '@/pages/landing/LandingHome';
import { Pricing } from '@/pages/landing/Pricing';
import { Features } from '@/pages/landing/Features';
import { Themes } from '@/pages/landing/Themes';
import { Login } from '@/pages/landing/Login';
import { SignUp } from '@/pages/landing/SignUp';
import { StorefrontPage } from '@/pages/storefront/StorefrontPage';

export const router = createBrowserRouter([
  {
    path: '/',
    children: [
      { index: true, element: <LandingHome /> },
      { path: 'pricing', element: <Pricing /> },
      { path: 'features', element: <Features /> },
      { path: 'themes', element: <Themes /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <SignUp /> },
      { path: 'store', element: <StorefrontPage /> },
      {
        path: 'admin',
        element: (
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <AdminOverview /> },
          { path: 'products', element: <AdminProducts /> },
          { path: 'orders', element: <AdminOrders /> },
          { path: 'customers', element: <AdminCustomers /> },
          { path: 'theme', element: <AdminTheme /> },
          { path: 'billing', element: <AdminBilling /> },
          { path: 'settings', element: <AdminSettings /> },
        ],
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
