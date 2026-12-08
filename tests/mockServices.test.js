import test from 'node:test';
import assert from 'node:assert/strict';
import { installLocalStorage } from './helpers.js';

installLocalStorage();
// Модулі імпортуються після встановлення localStorage
const { mockAuthService } = await import('../src/services/mockAuthService.js');
const { mockOrderService, setMockDelay, failNextMockRequest } = await import('../src/services/mockOrderService.js');
setMockDelay(0);

const input = { items: [{ dishId: 'dish-001', quantity: 1 }], comment: '', needsHelp: false, orderType: 'table' };
const alice = { name: 'Аліса', surname: '', phone: '+380671111111', email: 'Alice@Example.com', password: 'secret1' };
const bob = { name: 'Богдан', surname: '', phone: '+380672222222', email: 'bob@example.com', password: 'secret2' };

test('mockAuth: реєстрація, дубль пошти, вхід, вихід', async () => {
  const registered = await mockAuthService.register(alice);
  assert.equal(registered.ok, true);
  assert.equal(registered.user.email, 'alice@example.com'); // пошта нормалізується
  assert.equal('hash' in registered.user, false);          // пароль/хеш не потрапляють у публічний об'єкт
  assert.equal((await mockAuthService.getSession()).name, 'Аліса');

  const duplicate = await mockAuthService.register({ ...alice, email: 'alice@example.com' });
  assert.equal(duplicate.ok, false);
  assert.ok(duplicate.errors.email);

  await mockAuthService.logout();
  assert.equal(await mockAuthService.getSession(), null);

  assert.equal((await mockAuthService.login({ email: 'alice@example.com', password: 'wrong' })).ok, false);
  assert.equal((await mockAuthService.login({ email: 'nobody@example.com', password: 'secret1' })).ok, false);
  assert.equal((await mockAuthService.login({ email: 'ALICE@example.com', password: 'secret1' })).ok, true);
});

test('mockAuth: onChange сповіщає про вхід/вихід, updateProfile змінює дані', async () => {
  const events = [];
  const unsubscribe = mockAuthService.onChange((user) => events.push(user?.name ?? null));

  const updated = await mockAuthService.updateProfile({ name: 'Алісія', surname: 'Коваль', phone: '+380673333333' });
  assert.equal(updated.ok, true);
  assert.equal((await mockAuthService.getSession()).surname, 'Коваль');

  await mockAuthService.logout();
  unsubscribe();
  await mockAuthService.logout(); // після відписки події не фіксуються
  assert.deepEqual(events, ['Алісія', null]);
  assert.equal((await mockAuthService.updateProfile({ name: 'X' })).ok, false); // без сесії
});

test('mockOrders: без авторизації доступ заборонено', async () => {
  await assert.rejects(() => mockOrderService.getAll(), (e) => e.code === 'AUTH');
  await assert.rejects(() => mockOrderService.create(input), (e) => e.code === 'AUTH');
});

test('mockOrders: CRUD та розмежування за користувачами', async () => {
  await mockAuthService.login({ email: 'alice@example.com', password: 'secret1' });
  const created = await mockOrderService.create(input);
  assert.match(created.id, /^ord-/);
  assert.ok(created.created_at);
  assert.equal((await mockOrderService.getAll()).length, 1);
  assert.equal((await mockOrderService.getById(created.id)).id, created.id);

  const updated = await mockOrderService.update(created.id, { ...input, comment: 'Без цибулі' });
  assert.equal(updated.comment, 'Без цибулі');
  assert.equal(updated.id, created.id);
  assert.equal(updated.ownerId, created.ownerId); // власника оновлення не міняє

  // інший користувач не бачить і не може змінити чужі дані
  await mockAuthService.logout();
  await mockAuthService.register(bob);
  assert.deepEqual(await mockOrderService.getAll(), []);
  await assert.rejects(() => mockOrderService.getById(created.id), (e) => e.code === 'NOT_FOUND');
  await assert.rejects(() => mockOrderService.update(created.id, input), (e) => e.code === 'NOT_FOUND');
  await assert.rejects(() => mockOrderService.delete(created.id), (e) => e.code === 'NOT_FOUND');

  // власник видаляє своє
  await mockAuthService.logout();
  await mockAuthService.login({ email: 'alice@example.com', password: 'secret1' });
  await mockOrderService.delete(created.id);
  assert.deepEqual(await mockOrderService.getAll(), []);
});

test('mockOrders: імітація відмови та скасування запиту', async () => {
  failNextMockRequest('create');
  await assert.rejects(() => mockOrderService.create(input), (e) => e.code === 'MOCK_FAILURE');
  assert.ok(await mockOrderService.create(input)); // наступна спроба успішна

  const controller = new AbortController();
  controller.abort();
  await assert.rejects(() => mockOrderService.getAll({ signal: controller.signal }), (e) => e.name === 'AbortError');
});
