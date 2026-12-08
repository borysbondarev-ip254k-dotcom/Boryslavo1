import useOrders from '../../hooks/useOrders.js';
import AppButton from '../ui/AppButton.jsx';

export default function OrdersGate({ children }) {
  const { status, error, reload } = useOrders();

  if (status === 'loading') {
    return <p role="status" className="state-block">Завантаження замовлень…</p>;
  }

  if (status === 'error') {
    return (
      <div className="state-block">
        <p role="alert" className="field-error">{error}</p>
        <AppButton onClick={() => void reload()}>Спробувати ще раз</AppButton>
      </div>
    );
  }

  return children;
}
