import { useState, useEffect, useCallback, useRef } from 'react';
import { OrdersContext } from '../context/OrdersContext.js';
import { orderService } from '../services/orderService.js';
import { errorMessage } from '../services/ServiceError.js';
import useAuth from '../hooks/useAuth.js';

// Провайдер прив'язаний до користувача: для гостя дані не завантажуються (status = 'idle'),
// а при зміні акаунта AppLayout перемонтовує провайдер (key), тож чужі замовлення не «залишаються».
export default function OrdersProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState(userId ? 'loading' : 'idle'); // idle, loading, success, error
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isMutating, setIsMutating] = useState(false); // Для блокування кнопок

  const activeRead = useRef(null);
  const mutationLock = useRef(false);

  // Читання з сервісу. Стан змінюється лише після await, тож безпечно викликати з useEffect.
  const load = useCallback(async () => {
    if (mutationLock.current) return;
    activeRead.current?.abort();
    const controller = new AbortController();
    activeRead.current = controller;

    try {
      const records = await orderService.getAll({ signal: controller.signal });
      if (controller.signal.aborted) return;
      setOrders(records);
      setError('');
      setStatus('success');
    } catch (cause) {
      if (controller.signal.aborted) return;
      setError(errorMessage(cause));
      setStatus('error');
    }
  }, []);

  // Повторне завантаження за запитом користувача («Оновити», «Спробувати ще раз»).
  const reload = useCallback(() => {
    if (mutationLock.current) return Promise.resolve();
    setStatus('loading');
    setError('');
    return load();
  }, [load]);

  useEffect(() => {
    if (!userId) return undefined;
    void load();
    return () => {
      activeRead.current?.abort();
    };
  }, [userId, load]);

  const dismissNotice = useCallback(() => setNotice(''), []);

  // Універсальна функція для створення/редагування/видалення
  async function mutate(operation, apply, message) {
    if (mutationLock.current || status !== 'success') {
      return { ok: false, message: 'Дочекайтеся завершення операції.' };
    }

    mutationLock.current = true;
    setIsMutating(true);
    setNotice('');

    try {
      const result = await operation();
      setOrders((prev) => apply(prev, result));
      setNotice(message);
      return { ok: true, order: result };
    } catch (cause) {
      return { ok: false, message: errorMessage(cause) };
    } finally {
      mutationLock.current = false;
      setIsMutating(false);
    }
  }

  function createOrder(input) {
    return mutate(
      () => orderService.create(input),
      (prev, newOrder) => [newOrder, ...prev],
      'Замовлення створено.'
    );
  }

  function updateOrder(id, input) {
    return mutate(
      () => orderService.update(id, input),
      (prev, updated) => prev.map((o) => (o.id === id ? updated : o)),
      'Зміни збережено.'
    );
  }

  function deleteOrder(id) {
    return mutate(
      () => orderService.delete(id),
      (prev) => prev.filter((o) => o.id !== id),
      'Замовлення скасовано.'
    );
  }

  function getOrder(id) {
    return orders.find((o) => o.id === id);
  }

  return (
    <OrdersContext.Provider
      value={{
        orders, status, error, reload, isMutating,
        createOrder, updateOrder, deleteOrder, getOrder,
        notice, dismissNotice,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
}
