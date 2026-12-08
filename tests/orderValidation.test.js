import test from 'node:test';
import assert from 'node:assert/strict';
import { validateOrder } from '../src/domain/orderValidation.js';

const base = { items: [{ dishId: 'dish-001', quantity: 2 }], comment: '', needsHelp: false, orderType: 'table' };

test('validateOrder: порожній кошик — помилка', () => {
  const result = validateOrder({ ...base, items: [] });
  assert.equal(result.ok, false);
  assert.ok(result.errors.items);
});

test('validateOrder: кількість має бути цілою від 1 до 10', () => {
  for (const quantity of [0, 11, 1.5, 'abc']) {
    const result = validateOrder({ ...base, items: [{ dishId: 'dish-001', quantity }] });
    assert.equal(result.ok, false, `quantity=${quantity}`);
    assert.ok(result.errors['item-0']);
  }
});

test('validateOrder: понад 5 порцій потребують допомоги офіціанта', () => {
  const items = [{ dishId: 'dish-001', quantity: 6 }];
  assert.ok(validateOrder({ ...base, items, needsHelp: false }).errors.needsHelp);
  assert.equal(validateOrder({ ...base, items, needsHelp: true }).ok, true);
});

test('validateOrder: коментар 5–300 символів, порожній дозволено', () => {
  assert.equal(validateOrder({ ...base, comment: '' }).ok, true);
  assert.ok(validateOrder({ ...base, comment: 'ок' }).errors.comment);
  assert.ok(validateOrder({ ...base, comment: 'x'.repeat(301) }).errors.comment);
  assert.equal(validateOrder({ ...base, comment: 'Без цибулі' }).ok, true);
});

test('validateOrder: кількість приводиться до числа, вхідний об’єкт не змінюється', () => {
  const input = { ...base, items: [{ dishId: 'dish-001', quantity: '3' }] };
  const result = validateOrder(input);
  assert.equal(result.value.items[0].quantity, 3);
  assert.equal(input.items[0].quantity, '3');
});
