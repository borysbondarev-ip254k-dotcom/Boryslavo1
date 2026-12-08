import useOrders from '../../hooks/useOrders.js';
import AppButton from '../ui/AppButton.jsx';

export default function OrderNotice() {
  const { notice, dismissNotice } = useOrders();
  if (!notice) return null;

  return (
    <div className="operation-notice">
      <p role="status" className="operation-notice__text">{notice}</p>
      <AppButton variant="secondary" onClick={dismissNotice}>Закрити</AppButton>
    </div>
  );
}
