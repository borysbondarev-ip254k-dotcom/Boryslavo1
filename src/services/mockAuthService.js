// Локальний ДЕМО-режим автентифікації (VITE_DATA_SOURCE=mock або Supabase не налаштовано).
// Користувачі зберігаються у localStorage браузера; пароль — лише як SHA-256 із сіллю.
// Призначено виключно для навчальної демонстрації без бекенду. Для реальної роботи — Supabase Auth.

const USERS_KEY = 'boryslavo.demo.users';
const SESSION_KEY = 'boryslavo.demo.session';
const listeners = new Set();

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function readUsers() {
  const users = readJson(USERS_KEY, []);
  return Array.isArray(users) ? users : [];
}

function readSessionId() {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

function writeSessionId(id) {
  try {
    if (id) localStorage.setItem(SESSION_KEY, id);
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Сховище недоступне: сесія просто не збережеться.
  }
}

function publicUser(record) {
  if (!record) return null;
  const { id, email, name, surname, phone } = record;
  return { id, email, name, surname, phone };
}

function emit(user) {
  listeners.forEach((callback) => callback(user));
}

function randomId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  if (globalThis.crypto?.subtle) {
    const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  }
  // Небезпечний контекст (http без localhost): запасний, НЕ криптостійкий варіант лише для демо.
  let hash = 5381;
  for (const byte of data) hash = ((hash << 5) + hash + byte) >>> 0;
  return `weak-${hash.toString(16)}`;
}

const normalizeEmail = (email) => String(email ?? '').trim().toLowerCase();

// Ідентифікатор поточного користувача — потрібен mockOrderService для розмежування замовлень.
export function getMockSessionUserId() {
  const id = readSessionId();
  if (!id) return null;
  return readUsers().some((user) => user.id === id) ? id : null;
}

export const mockAuthService = {
  async getSession() {
    const id = readSessionId();
    return publicUser(readUsers().find((user) => user.id === id));
  },

  onChange(callback) {
    listeners.add(callback);
    return () => {
      listeners.delete(callback);
    };
  },

  async register({ name, surname = '', phone = '', email, password }) {
    const users = readUsers();
    const normalized = normalizeEmail(email);

    if (users.some((user) => user.email === normalized)) {
      return {
        ok: false,
        message: 'Користувач із такою поштою вже зареєстрований.',
        errors: { email: 'Ця пошта вже зареєстрована.' },
      };
    }

    const salt = randomId();
    const record = {
      id: randomId(),
      email: normalized,
      name,
      surname,
      phone,
      salt,
      hash: await hashPassword(password, salt),
    };

    if (!writeJson(USERS_KEY, [...users, record])) {
      return { ok: false, message: 'Не вдалося зберегти дані у браузері.', errors: {} };
    }

    writeSessionId(record.id);
    const user = publicUser(record);
    emit(user);
    return { ok: true, user };
  },

  async login({ email, password }) {
    const failure = { ok: false, message: 'Невірний email або пароль.', errors: {} };
    const record = readUsers().find((user) => user.email === normalizeEmail(email));
    if (!record) return failure;

    const hash = await hashPassword(password, record.salt);
    if (hash !== record.hash) return failure;

    writeSessionId(record.id);
    const user = publicUser(record);
    emit(user);
    return { ok: true, user };
  },

  async logout() {
    writeSessionId(null);
    emit(null);
  },

  async updateProfile({ name, surname = '', phone = '' }) {
    const id = readSessionId();
    const users = readUsers();
    const record = users.find((user) => user.id === id);
    if (!record) return { ok: false, message: 'Не авторизовано.', errors: {} };

    const updated = { ...record, name, surname, phone };
    if (!writeJson(USERS_KEY, users.map((user) => (user.id === id ? updated : user)))) {
      return { ok: false, message: 'Не вдалося зберегти дані у браузері.', errors: {} };
    }

    const user = publicUser(updated);
    emit(user);
    return { ok: true, user };
  },
};
