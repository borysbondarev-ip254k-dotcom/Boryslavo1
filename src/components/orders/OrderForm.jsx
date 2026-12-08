import AppButton from '../ui/AppButton.jsx';
import FormField from '../ui/FormField.jsx';
import { menu } from '../../data/menu.js';

export default function OrderForm({
  idPrefix, draft, errors = {}, operationError,
  onChange, onSubmit, onReset, submitLabel = 'Зберегти', isSubmitting = false,
}) {
  const commentId = `${idPrefix}-comment`;

  return (
    <form className="order-form" onSubmit={onSubmit} noValidate aria-label="Форма замовлення">
      {operationError && <p role="alert" className="field-error">{operationError}</p>}

      <h3 className="order-form__heading">Страви у замовленні:</h3>

      {errors.items && (
        <p className="field-error form-message" role="alert">{errors.items}</p>
      )}

      <ul className="order-form__items">
        {draft.items.map((item, index) => {
          const dish = menu.find((d) => d.id === item.dishId);
          if (!dish) return null;
          const qtyId = `${idPrefix}-qty-${index}`;
          const qtyError = errors[`item-${index}`];

          return (
            <li key={item.dishId} className="order-form__item">
              {dish.image && (
                <img className="order-form__thumb" src={dish.image} alt={dish.name} />
              )}

              <div className="order-form__item-info">
                <strong>{dish.name}</strong>
                <br />
                <span className="order-form__item-price">{dish.price} грн / порція</span>
              </div>

              <div className="order-form__qty">
                <label htmlFor={qtyId} className="visually-hidden">
                  Кількість порцій: {dish.name}
                </label>
                <input
                  id={qtyId}
                  type="number" min={1} max={10}
                  value={item.quantity}
                  onChange={(e) => onChange(`items[${index}].quantity`, e.target.value)}
                  disabled={isSubmitting}
                  aria-invalid={qtyError ? true : undefined}
                />
              </div>
              {qtyError && <span className="field-error">{qtyError}</span>}
            </li>
          );
        })}
      </ul>

      <fieldset className="order-type">
        <legend>Де буде замовлення?</legend>
        <label className="order-type__option">
          <input type="radio" name="orderType" value="table" checked={draft.orderType === 'table'} onChange={(e) => onChange('orderType', e.target.value)} /> До столика
        </label>
        <label className="order-type__option">
          <input type="radio" name="orderType" value="takeaway" checked={draft.orderType === 'takeaway'} onChange={(e) => onChange('orderType', e.target.value)} /> З собою
        </label>
      </fieldset>

      <FormField id={commentId} label="Загальний коментар" hint="Побажання до всього замовлення." error={errors.comment}>
        <textarea id={commentId} rows={3} value={draft.comment} onChange={(e) => onChange('comment', e.target.value)} />
      </FormField>

      <label className="checkbox-field">
        <input type="checkbox" checked={draft.needsHelp} onChange={(e) => onChange('needsHelp', e.target.checked)} /> Потрібна допомога офіціанта
      </label>
      {errors.needsHelp && <p className="field-error">{errors.needsHelp}</p>}

      <div className="form-actions form-actions--spaced">
        <AppButton type="submit" disabled={isSubmitting}>{isSubmitting ? 'Збереження…' : submitLabel}</AppButton>
        <AppButton type="button" variant="secondary" onClick={onReset} disabled={isSubmitting}>Очистити</AppButton>
      </div>
    </form>
  );
}
