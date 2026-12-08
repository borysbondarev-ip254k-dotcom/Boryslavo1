export function validateOrder(input) {
  const errors = {};
  const comment = (input.comment ?? '').trim();
  const items = input.items || [];

  if (items.length === 0) {
    errors.items = 'Додайте хоча б одну страву до замовлення.';
  } else {
    let totalPortions = 0;
    items.forEach((item, index) => {
      const qty = Number(item.quantity);
      if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
        errors[`item-${index}`] = 'Кількість має бути від 1 до 10.';
      }
      totalPortions += qty;
    });

    if (comment.length > 0 && (comment.length < 5 || comment.length > 300)) {
      errors.comment = 'Коментар має містити від 5 до 300 символів.';
    }

    if (totalPortions > 5 && !input.needsHelp) {
      errors.needsHelp = 'Для замовлення понад 5 порцій допомога обов’язкова.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    value: {
      ...input,
      comment,
      items: items.map(it => ({ ...it, quantity: Number(it.quantity) }))
    },
  };
}