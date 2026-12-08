import { useState, useCallback, useMemo } from 'react';
import { MenuSelectionContext } from '../context/MenuSelectionContext.js';

export default function MenuSelectionProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = useCallback((dishId) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.dishId === dishId);
      if (existing) {
        return prev.map((item) =>
          item.dishId === dishId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { dishId, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((dishId) => {
    setCart((prev) => prev.filter((item) => item.dishId !== dishId));
  }, []);

  const updateQuantity = useCallback((dishId, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.dishId !== dishId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.dishId === dishId ? { ...item, quantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const value = useMemo(
    () => ({ cart, addToCart, updateQuantity, removeFromCart, clearCart }),
    [cart, addToCart, updateQuantity, removeFromCart, clearCart]
  );

  return <MenuSelectionContext.Provider value={value}>{children}</MenuSelectionContext.Provider>;
}
