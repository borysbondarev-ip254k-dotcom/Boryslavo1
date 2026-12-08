import { Link } from 'react-router';
import AppButton from '../ui/AppButton.jsx';
import useMenuSelection from '../../hooks/useMenuSelection.js';

// Кнопка «Додати» або панель кошика для однієї страви (картка в меню та сторінка деталей).
export default function DishCartControls({ dish }) {
  const { cart, addToCart, removeFromCart } = useMenuSelection();
  const cartItem = cart.find((item) => item.dishId === dish.id);

  if (!cartItem) {
    return <AppButton onClick={() => addToCart(dish.id)}>Додати до замовлення</AppButton>;
  }

  return (
    <div className="cart-panel">
      <div className="cart-panel__row">
        <span className="cart-panel__count">У кошику: {cartItem.quantity}</span>
        <AppButton variant="danger" onClick={() => removeFromCart(dish.id)}>Прибрати</AppButton>
      </div>
      <Link to="/orders/new" className="orders-btn orders-btn--primary cart-panel__link">
        Перейти до оформлення →
      </Link>
    </div>
  );
}
