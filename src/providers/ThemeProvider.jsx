import { useState, useEffect, useMemo } from 'react';
import { ThemeContext } from '../context/ThemeContext.js';

const STORAGE_KEY = 'boryslavo.theme';
const THEMES = ['light', 'dark'];

function readStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return THEMES.includes(stored) ? stored : 'light';
  } catch {
    return 'light'; // localStorage недоступний (приватний режим тощо)
  }
}

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readStoredTheme);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Вибір теми просто не збережеться між сесіями.
    }
    // data-theme на <html> перемикає CSS-змінні темної теми
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
