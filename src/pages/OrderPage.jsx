import { useState, useRef } from 'react';
import { Link } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';
import AppButton from '../components/ui/AppButton.jsx';
import OrderForm from '../components/orders/OrderForm.jsx';
import OrderSummary from '../components/orders/OrderSummary.jsx';
import { validateOrder } from '../domain/orderValidation.js';

// Спільна сторінка-форма для створення та редагування замовлення.
export default function OrderPage({
  title, subtitle, initialItems = [], initialDraft = {},
  onSave, onCancel, onDelete, cancelLabel = 'Скасувати', submitLabel = 'Зберегти',
}) {
  const [draft, setDraft] = useState(() => ({
    items: (initialItems || []).map((it) => ({ ...it })),
    comment: initialDraft.comment ?? '',
    needsHelp: Boolean(initialDraft.needsHelp),
    orderType: initialDraft.orderType ?? 'table',
  }));

  const [attempted, setAttempted] = useState(false);
  const [operationError, setOperationError] = useState('');

  // Стани для асинхронного збереження
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitting = useRef(false);

  const validation = validateOrder(draft);
  // Помилки показуються ТІЛЬКИ якщо була спроба відправити форму
  const errors = attempted ? validation.errors : {};

  function handleChange(field, value) {
    if (isSubmitting) return; // Блокуємо зміни під час збереження

    if (field.startsWith('items[')) {
      const index = parseInt(field.match(/\[(\d+)\]/)[1], 10);
      // Імутабельне оновлення: стан не змінюється напряму
      setDraft((prev) => ({
        ...prev,
        items: prev.items.map((item, i) => (i === index ? { ...item, quantity: value } : item)),
      }));
    } else {
      setDraft((prev) => ({ ...prev, [field]: value }));
    }
    setOperationError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;

    setAttempted(true);
    setOperationError('');

    if (!validation.ok) return;

    submitting.current = true;
    setIsSubmitting(true);

    try {
      // Чекаємо, поки onSave (updateOrder/createOrder) відпрацює
      const result = await onSave(validation.value);

      // Якщо є помилка, показуємо її. Якщо успіх — перехід робить батьківський компонент.
      if (result && !result.ok) {
        setOperationError(result.message || 'Не вдалося зберегти замовлення.');
      }
    } catch {
      setOperationError('Сталася помилка під час збереження.');
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <div className="order-edit-page">
      <div className="order-edit-page__header order-edit-page__header--split">
        <div>
          <PageHeading title={title} className="order-edit-page__title" />
          {subtitle && <p className="order-edit-page__subtitle">{subtitle}</p>}
        </div>

        {/* Кнопку показуємо лише при створенні (onDelete немає) */}
        {!onDelete && (
          <div className="order-edit-page__cta">
            <span className="arrow-bounce-right" aria-hidden="true">➡️</span>
            <Link to="/menu" className="app-button app-button-secondary">
              Перейти до страв
            </Link>
            <span className="arrow-bounce-left" aria-hidden="true">⬅️</span>
          </div>
        )}
      </div>

      {/* Двоколонкова сітка */}
      <div className="order-edit-page__grid">
        {/* Ліва колонка — форма */}
        <div className="order-form-card">
          <OrderForm
            idPrefix="order"
            draft={draft}
            errors={errors}
            operationError={operationError}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={() => {
              if (isSubmitting) return;
              setDraft({ items: [], comment: '', needsHelp: false, orderType: 'table' });
              setAttempted(false);
              setOperationError('');
            }}
            submitLabel={submitLabel}
            isSubmitting={isSubmitting}
          />
        </div>

        {/* Права колонка — підсумок і кнопки */}
        <aside className="order-edit-page__aside">
          <OrderSummary draft={draft} />

          <div className="order-edit-page__actions">
            <AppButton variant="secondary" onClick={onCancel} disabled={isSubmitting}>
              {cancelLabel}
            </AppButton>
            {onDelete && (
              <AppButton variant="danger" onClick={onDelete} disabled={isSubmitting}>
                Скасувати замовлення
              </AppButton>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
