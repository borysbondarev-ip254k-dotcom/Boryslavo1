import { lazy } from 'react';
import { Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout.jsx';
import OrdersLayout from './components/layout/OrdersLayout.jsx';
import ProtectedRoute from './components/auth/ProtectedRoute.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Ледаче завантаження маршрутів (code splitting): код сторінки підвантажується при першому переході.
// Fallback для <Suspense> задано в AppLayout.
const MenuPage = lazy(() => import('./pages/MenuPage.jsx'));
const DishDetailsPage = lazy(() => import('./pages/DishDetailsPage.jsx'));
const ContactsPage = lazy(() => import('./pages/ContactsPage.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const RegisterPage = lazy(() => import('./pages/RegisterPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));
const OrdersPage = lazy(() => import('./pages/OrdersPage.jsx'));
const OrderCreatePage = lazy(() => import('./pages/OrderCreatePage.jsx'));
const OrderDetailsPage = lazy(() => import('./pages/OrderDetailsPage.jsx'));
const OrderEditPage = lazy(() => import('./pages/OrderEditPage.jsx'));

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />

        <Route path="menu">
          <Route index element={<MenuPage />} />
          <Route path=":dishId" element={<DishDetailsPage />} />
        </Route>

        <Route path="contacts" element={<ContactsPage />} />

        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

        {/* Спочатку перевірка авторизації (ProtectedRoute), потім завантаження замовлень (OrdersGate) */}
        <Route path="orders" element={<ProtectedRoute><OrdersLayout /></ProtectedRoute>}>
          <Route index element={<OrdersPage />} />
          <Route path="new" element={<OrderCreatePage />} />
          <Route path=":orderId" element={<OrderDetailsPage />} />
          <Route path=":orderId/edit" element={<OrderEditPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
