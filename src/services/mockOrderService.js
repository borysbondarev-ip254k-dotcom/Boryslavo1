import { orders as initialOrders } from '../data/orders.js';
import { ServiceError } from './ServiceError.js';
import { getMockSessionUserId } from './mockAuthService.js';

// Локальний сервіс замовлень для демо-режиму. Кожен запис належить користувачеві (ownerId),
// тому різні акаунти в одному браузері не бачать замовлень один одного.
const storageKey = 'boryslavo.orders.v3';
const failures = new Set();
let delayMs = 600; // імітація затримки мережі

export function failNextMockRequest(operation) {
  failures.add(operation);
}

// Для автоматичних тестів затримку можна вимкнути.
export function setMockDelay(ms) {
  delayMs = Math.max(0, Number(ms) || 0);
}

function pause(signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort);
      resolve();
    }, delayMs);

    function abort() {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
      reject(new DOMException('Aborted', 'AbortError'));
    }
    signal?.addEventListener('abort', abort, { once: true });
  });
}

async function before(operation, signal) {
  await pause(signal);
  if (failures.delete(operation)) {
    throw new ServiceError('Навчальна відмова сервісу. Повторіть дію.', { code: 'MOCK_FAILURE' });
  }
}

function requireOwner() {
  const ownerId = getMockSessionUserId();
  if (!ownerId) throw new ServiceError('Не авторизовано', { code: 'AUTH' });
  return ownerId;
}

function read() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw === null) return [...initialOrders];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('Not array');
    return parsed;
  } catch {
    throw new ServiceError('Не вдалося прочитати локальні дані.', { code: 'STORAGE_READ' });
  }
}

function write(orders) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(orders));
  } catch {
    throw new ServiceError('Не вдалося зберегти локальні дані.', { code: 'STORAGE_WRITE' });
  }
}

function findOwned(orders, id, ownerId) {
  const record = orders.find((entry) => entry.id === id && entry.ownerId === ownerId);
  if (!record) {
    throw new ServiceError('Замовлення не знайдено.', { code: 'NOT_FOUND' });
  }
  return record;
}

export const mockOrderService = {
  async getAll({ signal } = {}) {
    await before('getAll', signal);
    const ownerId = requireOwner();
    return read().filter((order) => order.ownerId === ownerId);
  },

  async getById(id, { signal } = {}) {
    await before('getById', signal);
    return findOwned(read(), id, requireOwner());
  },

  async create(input) {
    await before('create');
    const ownerId = requireOwner();
    const newOrder = {
      ...input,
      id: `ord-${crypto.randomUUID().slice(0, 8)}`,
      ownerId,
      created_at: new Date().toISOString(),
    };
    write([...read(), newOrder]);
    return newOrder;
  },

  async update(id, input) {
    await before('update');
    const ownerId = requireOwner();
    const orders = read();
    const record = findOwned(orders, id, ownerId);

    const updated = { ...record, ...input, id: record.id, ownerId };
    write(orders.map((order) => (order === record ? updated : order)));
    return updated;
  },

  async delete(id) {
    await before('delete');
    const ownerId = requireOwner();
    const orders = read();
    const record = findOwned(orders, id, ownerId);

    write(orders.filter((order) => order !== record));
  },
};
