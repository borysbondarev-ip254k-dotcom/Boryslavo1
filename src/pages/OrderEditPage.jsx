import { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router';
import OrderPage from './OrderPage.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import useOrders from '../hooks/useOrders.js';

export default function OrderEditPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { getOrder, updateOrder, deleteOrder } = useOrders();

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
    const confirmed = window.confirm(`Ви впевнені, що хочете скасувати замовлення ${order.id}?`);
    if (!confirmed) return;

    const result = await deleteOrder(order.id);

    if (result.ok && pageAlive.current) {
      navigate('/orders', { replace: true }); // Після видалення йдемо до списку
    } else if (!result.ok) {
      window.alert(result.message || 'Не вдалося видалити замовлення.');
    }
  }

  return (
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
  );
}
