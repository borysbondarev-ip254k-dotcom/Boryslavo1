import { Suspense } from 'react';
import { Outlet } from 'react-router';
import SiteHeader from './SiteHeader.jsx';
import Footer from './Footer.jsx';
import MenuSelectionProvider from '../../providers/MenuSelectionProvider.jsx';
import OrdersProvider from '../../providers/OrdersProvider.jsx';
import FontSizeProvider from '../../providers/FontSizeProvider.jsx';
import ThemeProvider from '../../providers/ThemeProvider.jsx';
import useAuth from '../../hooks/useAuth.js';
import { SITE_NAME } from '../../data/site.js';

const navigationLinks = [
  { to: '/', label: 'Головна', end: true },
  { to: '/menu', label: 'Меню' },
  { to: '/contacts', label: 'Контакти' },
];

export default function AppLayout() {
  const { user } = useAuth();

  return (
    <ThemeProvider>
      <FontSizeProvider>
        <a className="skip-link" href="#main-content">Перейти до вмісту</a>
        <SiteHeader title={SITE_NAME} links={navigationLinks} />
        <main id="main-content" tabIndex={-1}>
          <MenuSelectionProvider>
            {/* key: при вході/виході провайдер замовлень створюється наново, чужих даних не лишається */}
            <OrdersProvider key={user?.id ?? 'guest'}>
              <Suspense fallback={<p role="status" className="state-block">Завантаження…</p>}>
                <Outlet />
              </Suspense>
            </OrdersProvider>
          </MenuSelectionProvider>
        </main>
        <Footer />
      </FontSizeProvider>
    </ThemeProvider>
  );
}
