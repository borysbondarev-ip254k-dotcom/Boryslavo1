import useOrders from './useOrders.js';

export default function useDeleteOrder() {
  const { deleteOrder } = useOrders();

  return function deleteWithConfirmation(order) {
    const confirmed = window.confirm(`Скасувати замовлення ${order.id}?\n\nСкасування неможливо відмінити.`);
    if (!confirmed) return { ok: false, cancelled: true };
    return deleteOrder(order.id);
  };
}
