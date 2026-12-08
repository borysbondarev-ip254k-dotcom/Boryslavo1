import { Navigate, useLocation } from 'react-router';
import useAuth from '../../hooks/useAuth.js';

export default function ProtectedRoute({ children }) {
  const { user, ready } = useAuth();
  const location = useLocation();

  if (!ready) {
    return <p role="status" className="state-block">Завантаження…</p>;
  }
  if (!user) {
    // Запам'ятовуємо, куди хотів потрапити користувач, щоб повернути його після входу
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }
  return children;
}
