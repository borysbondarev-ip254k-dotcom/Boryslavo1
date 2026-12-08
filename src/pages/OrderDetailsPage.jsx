import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';
import AppButton from '../components/ui/AppButton.jsx';
import useOrders from '../hooks/useOrders.js';
import useDeleteOrder from '../hooks/useDeleteOrder.js';
import { menu } from '../data/menu.js';
import NotFoundPage from './NotFoundPage.jsx';

export default function OrderDetailsPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const { getOrder, isMutating } = useOrders();
  const deleteWithConfirmation = useDeleteOrder();

  // Локальний стан для помилки видалення
  const [error, setError] = useState('');

  // Захист від оновлення стану після розмонтування сторінки
  const pageAlive = useRef(false);
  useEffect(() => {
    pageAlive.current = true;
    return () => {
      pageAlive.current = false;
    };
  }, []);

  const order = getOrder(orderId);
  if (!order) {
    return <NotFoundPage title="Замовлення не знайдено" />;
  }

  const orderTypeLabel = order.orderType === 'takeaway' ? 'З собою' : 'До столика';

  // Рахуємо загальну суму
  const total = order.items.reduce((sum, item) => {
    const dish = menu.find((d) => d.id === item.dishId);
    return sum + (dish ? dish.price * Number(item.quantity) : 0);
  }, 0);

  async function handleDelete() {
    if (isMutating) return; // Захист від подвійного кліку

    setError('');
    const result = await deleteWithConfirmation(order);

    if (!pageAlive.current) return;

    if (result.ok) {
      navigate('/orders', { replace: true });
    } else if (!result.cancelled) {
      setError(result.message || 'Не вдалося видалити замовлення.');
    }
  }

  return (
    <div className="order-edit-page">
      <div className="order-edit-page__header">
        <div>
          <PageHeading title={`Замовлення ${order.id}`} className="order-edit-page__title" />
          <p className="order-edit-page__subtitle">Перегляд збереженого запису</p>
        </div>
      </div>

      <div className="order-summary-card order-details-card">
        <h2 className="order-summary-card__title">Деталі</h2>

        {error && <p role="alert" className="field-error form-message">{error}</p>}

        <dl className="order-summary">
          <div className="order-summary__row">
            <dt>Тип обслуговування</dt>
            <dd>{orderTypeLabel}</dd>
          </div>

          <div className="order-summary__row">
            <dt>Допомога офіціанта</dt>
            <dd>{order.needsHelp ? 'Потрібна' : 'Не потрібна'}</dd>
          </div>

          <div className="order-summary__row">
            <dt>Сума</dt>
            <dd><strong className="order-details__total">{total} грн</strong></dd>
          </div>

          <div className="order-summary__row order-summary__row--full">
            <dt>Страви у замовленні</dt>
            <dd>
              <ul className="order-details__list">
                {order.items.map((item, idx) => {
                  const dish = menu.find((d) => d.id === item.dishId);
                  if (!dish) return null;
                  return (
                    <li key={idx} className="order-details__item">
                      {dish.image && (
                        <img className="order-details__thumb" src={dish.image} alt={dish.name} />
                      )}
                      <div className="order-details__item-info">
                        <div className="order-details__item-name">{dish.name}</div>
                        <div className="order-details__item-meta">
                          {item.quantity} порц. × {dish.price} грн
                        </div>
                      </div>
                      <div className="order-details__item-sum">
                        {dish.price * Number(item.quantity)} грн
                      </div>
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>

          <div className="order-summary__row order-summary__row--full">
            <dt>Коментар</dt>
            <dd className="order-details__comment">{order.comment || '—'}</dd>
          </div>
        </dl>

        <div className="form-actions order-details__actions">
          <Link to={`/orders/${order.id}/edit`} className="app-button app-button-primary">
            Редагувати
          </Link>
          <AppButton variant="danger" onClick={handleDelete} disabled={isMutating}>
            {isMutating ? 'Видалення…' : 'Видалити'}
          </AppButton>
          <Link to="/orders" className="app-button app-button-secondary">
            До списку
          </Link>
        </div>
      </div>
    </div>
  );
}
