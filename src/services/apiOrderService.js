import { ServiceError } from './ServiceError.js';

export function createApiOrderService(baseUrl) {
  const base = String(baseUrl ?? '').trim().replace(/\/+$/, '');
  if (!base) {
    throw new Error('Для режиму api потрібно задати VITE_API_BASE_URL.');
  }

  async function request(path, { method = 'GET', body, signal } = {}) {
    try {
      const response = await fetch(`${base}${path}`, {
        method,
        signal,
        headers: {
          'Content-Type': 'application/json',
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
      });

      if (!response.ok) {
        throw new ServiceError('Помилка сервера', { status: response.status });
      }
      if (response.status === 204) return undefined;
      return await response.json();
    } catch (error) {
      // Власні помилки сервісу (напр. 404/500) і скасування запиту передаємо без змін.
      if (error instanceof ServiceError || error.name === 'AbortError') throw error;
      throw new ServiceError('Не вдалося зв’язатися із сервером.', { code: 'NETWORK' });
    }
  }

  return {
    async getAll({ signal } = {}) { return request('/orders', { signal }); },
    async getById(id, { signal } = {}) { return request(`/orders/${id}`, { signal }); },
    async create(input) { return request('/orders', { method: 'POST', body: input }); },
    async update(id, input) { return request(`/orders/${id}`, { method: 'PUT', body: input }); },
    async delete(id) { return request(`/orders/${id}`, { method: 'DELETE' }); },
  };
}