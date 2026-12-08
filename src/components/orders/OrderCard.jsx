import { Link } from 'react-router';
import AppButton from '../ui/AppButton.jsx';
import { menu } from '../../data/menu.js';

export default function OrderCard({ order, onDelete, isMutating }) {
  const total = order.items.reduce((sum, item) => {
    const dish = menu.find((d) => d.id === item.dishId);
    return sum + (dish ? dish.price * Number(item.quantity) : 0);
  }, 0);

  return (
    <article className="order-card order-card--no-image">
      <div className="order-card__main">
        {/* Шапка картки: ID та тип замовлення */}
        <div className="order-card__head">
          <span className="order-card__id">{order.id}</span>
          <span className="order-card__badge order-card__badge--type">
            {order.orderType === 'takeaway' ? 'З собою' : 'До столика'}
          </span>
        </div>

        {/* Список страв */}
        <div className="order-card__items">
          {order.items.map((item, index) => {
            const dish = menu.find((d) => d.id === item.dishId);
            if (!dish) return null;
            return (
              <div key={index} className="order-card__item">
                {dish.image && (
                  <img className="order-card__thumb" src={dish.image} alt={dish.name} />
                )}
                <div>
                  <div className="order-card__item-name">{dish.name}</div>
                  <div className="order-card__item-meta">
                    {item.quantity} порц. × {dish.price} грн
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Блок з кількістю страв */}
      <div className="order-card__quantity">
        <div className="order-card__quantity-value">{order.items.length}</div>
        <div className="order-card__quantity-label">страв</div>
      </div>

      {/* Підвал картки з коментарем, сумою та кнопками */}
      <div className="order-card__footer">
        <p className="order-card__comment">
          <strong>Коментар:</strong> {order.comment || '—'}
        </p>
        <p className="order-card__total">
          Разом: <strong>{total} грн</strong>
        </p>

        <div className="order-card__actions">
          <Link to={`/orders/${order.id}`} className="app-button app-button-secondary">
            Перегляд
          </Link>
          <Link to={`/orders/${order.id}/edit`} className="app-button app-button-secondary">
            Редагувати
          </Link>
          <AppButton variant="danger" onClick={() => onDelete(order)} disabled={isMutating}>
            Видалити
          </AppButton>
        </div>
      </div>
    </article>
  );
}
