import { useState, useEffect, useMemo } from 'react';
import { FontSizeContext } from '../context/FontSizeContext.js';

const STORAGE_KEY = 'boryslavo.fontSize';

// Базовий розмір шрифту <html>: змінює всі розміри в rem
const SIZE_MAP = {
  normal: '16px',
  large: '18px',
  xlarge: '20px',
};

function readStoredSize() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return Object.hasOwn(SIZE_MAP, stored) ? stored : 'normal';
  } catch {
    return 'normal';
  }
}

export default function FontSizeProvider({ children }) {
  const [fontSize, setFontSize] = useState(readStoredSize);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, fontSize);
    } catch {
      // Вибір розміру просто не збережеться між сесіями.
    }
    document.documentElement.style.fontSize = SIZE_MAP[fontSize];
  }, [fontSize]);

  const value = useMemo(() => ({ fontSize, setFontSize }), [fontSize]);

  return <FontSizeContext.Provider value={value}>{children}</FontSizeContext.Provider>;
}
