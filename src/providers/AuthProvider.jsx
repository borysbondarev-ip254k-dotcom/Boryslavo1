import { useState, useEffect, useCallback, useMemo } from 'react';
import { AuthContext } from '../context/AuthContext.js';
import { authService } from '../services/authService.js';

function sameUser(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    a.id === b.id &&
    a.email === b.email &&
    a.name === b.name &&
    a.surname === b.surname &&
    a.phone === b.phone
  );
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Не створюємо новий об'єкт користувача, якщо дані не змінились (токен оновлюється подіями).
  const applyUser = useCallback((next) => {
    setUser((prev) => (sameUser(prev, next) ? prev : next));
  }, []);

  useEffect(() => {
    let active = true;

    authService
      .getSession()
      .then((current) => {
        if (active) applyUser(current);
      })
      .catch(() => {
        // Якщо сесію прочитати не вдалося — працюємо як гість.
      })
      .finally(() => {
        if (active) setReady(true);
      });

    const unsubscribe = authService.onChange((next) => {
      if (active) applyUser(next);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [applyUser]);

  const logout = useCallback(async () => {
    await authService.logout();
    applyUser(null);
  }, [applyUser]);

  const value = useMemo(
    () => ({
      user,
      ready,
      register: authService.register,
      login: authService.login,
      updateProfile: authService.updateProfile,
      logout,
    }),
    [user, ready, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
