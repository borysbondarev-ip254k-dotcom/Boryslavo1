import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import OrderPage from './OrderPage.jsx';
import useMenuSelection from '../hooks/useMenuSelection.js';
import useOrders from '../hooks/useOrders.js';

export default function OrderCreatePage() {
  const navigate = useNavigate();
  const { cart, clearCart } = useMenuSelection();
  const { createOrder } = useOrders();

  // Перевіряємо, чи сторінка ще відкрита, перш ніж переходити після асинхронного збереження
  const pageAlive = useRef(false);
  useEffect(() => {
    pageAlive.current = true;
    return () => {
      pageAlive.current = false;
    };
  }, []);

  async function handleSave(draft) {
    const result = await createOrder({
      items: draft.items,
      comment: draft.comment,
      needsHelp: draft.needsHelp,
      orderType: draft.orderType,
    });

    // Переходимо лише якщо збереження успішне і сторінка досі відкрита
    if (result.ok && pageAlive.current) {
      clearCart();
      navigate('/orders', { replace: true });
    }

    // Повертаємо результат, щоб форма могла показати помилку
    return result;
  }

  function handleCancel() {
    navigate('/menu');
  }

  return (
    <OrderPage
      title="Оформлення замовлення"
      initialItems={cart}
      onSave={handleSave}
      onCancel={handleCancel}
      submitLabel="Створити замовлення"
    />
  );
}
