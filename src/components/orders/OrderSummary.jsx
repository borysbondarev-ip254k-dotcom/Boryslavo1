import { menu } from '../../data/menu.js';

export default function OrderSummary({ draft }) {
  const orderTypeLabel = draft.orderType === 'takeaway' ? 'З собою' : 'До столика';
  
  // Рахуємо загальну суму
  const total = draft.items.reduce((sum, item) => {
    const dish = menu.find((d) => d.id === item.dishId);
    return sum + (dish ? dish.price * Number(item.quantity) : 0);
  }, 0);

  return (
    <div className="order-summary-card">
      <h2 className="order-summary-card__title">Поточна чернетка</h2>
      
      <dl className="order-summary">
        <div className="order-summary__row">
          <dt>Тип</dt>
          <dd>{orderTypeLabel}</dd>
        </div>

        <div className="order-summary__row order-summary__row--full">
          <dt>Страви</dt>
          <dd>
            {draft.items.length === 0 ? (
              <span className="field-error">Кошик порожній</span>
            ) : (
              <ul className="order-summary__list">
                {draft.items.map((item, idx) => {
                  const dish = menu.find((d) => d.id === item.dishId);
                  if (!dish) return null;
                  return (
                    <li key={idx}>
                      {dish.name} — {item.quantity} порц.
                    </li>
                  );
                })}
              </ul>
            )}
          </dd>
        </div>

        <div className="order-summary__row">
          <dt>Разом</dt>
          <dd><strong>{total} грн</strong></dd>
        </div>

        <div className="order-summary__row">
          <dt>Допомога офіціанта</dt>
          <dd>{draft.needsHelp ? 'Потрібна' : 'Не потрібна'}</dd>
        </div>

        <div className="order-summary__row order-summary__row--full">
          <dt>Коментар</dt>
          <dd>{draft.comment || 'Ще не вказано'}</dd>
        </div>
      </dl>
    </div>
  );
}