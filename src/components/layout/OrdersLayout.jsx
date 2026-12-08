import { Outlet } from 'react-router';
import OrdersGate from '../orders/OrdersGate.jsx';
import OrderNotice from '../orders/OrderNotice.jsx';

export default function OrdersLayout() {
  return (
    <OrdersGate>
      <OrderNotice />
      <Outlet />
    </OrdersGate>
  );
}
