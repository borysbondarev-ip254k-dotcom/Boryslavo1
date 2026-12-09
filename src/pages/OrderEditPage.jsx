import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import OrderPage from './OrderPage.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import useOrders from '../hooks/useOrders.js';
import useDeleteOrder from '../hooks/useDeleteOrder.js';

export default function OrderEditPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrder, updateOrder } = useOrders();
  const deleteWithConfirmation = useDeleteOrder();
  const [error, setError] = useState('');

  const order = getOrder(orderId);

  const pageAlive = useRef(false);
  useEffect(() => {
    pageAlive.current = true;
    return () => {
      pageAlive.current = false;
    };
  }, []);

  if (!order) {
    return <NotFoundPage title="Замовлення не знайдено" />;
  }

  async function handleSave(draft) {
    const result = await updateOrder(order.id, draft);

    if (result.ok && pageAlive.current) {
      navigate(`/orders/${order.id}`, { replace: true });
    }
    return result;
  }

  async function handleDelete() {
    setError('');
    const result = await deleteWithConfirmation(order);

    if (!pageAlive.current) return;

    if (result.ok) {
      navigate('/orders', { replace: true }); // Після видалення йдемо до списку
    } else if (!result.cancelled) {
      setError(result.message || 'Не вдалося видалити замовлення.');
    }
  }

  return (
    <>
      {error && <p role="alert" className="field-error form-message">{error}</p>}
      <OrderPage
        title={`Редагування замовлення ${order.id}`}
        initialItems={order.items}
        initialDraft={order}
        onSave={handleSave}
        onCancel={() => navigate(`/orders/${order.id}`)}
        onDelete={handleDelete}
        submitLabel="Зберегти зміни"
        cancelLabel="Назад без змін"
      />
    </>
  );
}
