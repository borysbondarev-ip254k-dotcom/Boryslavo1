import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import useAuth from '../../hooks/useAuth.js';
import FontSizeSwitcher from '../layout/FontSizeSwitcher.jsx';
import ThemeSwitcher from '../layout/ThemeSwitcher.jsx';

export default function UserMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  async function handleLogout() {
    setOpen(false);
    await logout();
    navigate('/');
  }

  const close = () => setOpen(false);

  return (
    <div className="user-menu" ref={wrapperRef}>
      <button
        type="button"
        className="user-menu__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Меню користувача"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z" />
        </svg>
        <span className="user-menu__name">{user ? user.name : 'Гість'}</span>
      </button>

      {open && (
        <div className="user-menu__dropdown">
          {user ? (
            <>
              <div className="user-menu__header">
                <strong>{user.name} {user.surname}</strong>
                <small>{user.email}</small>
              </div>
              <Link to="/profile" className="user-menu__item" onClick={close}>
                Мій профіль
              </Link>
              <Link to="/orders/new" className="user-menu__item" onClick={close}>
                Створити замовлення
              </Link>
              <Link to="/orders" className="user-menu__item" onClick={close}>
                Мої замовлення
              </Link>

              <FontSizeSwitcher />
              <ThemeSwitcher />

              <button type="button" className="user-menu__item user-menu__item--danger" onClick={handleLogout}>
                Вийти
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="user-menu__item" onClick={close}>
                Авторизація
              </Link>
              <Link to="/register" className="user-menu__item" onClick={close}>
                Реєстрація
              </Link>

              <FontSizeSwitcher />
              <ThemeSwitcher />
            </>
          )}
        </div>
      )}
    </div>
  );
}
