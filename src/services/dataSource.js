import { isSupabaseConfigured } from './supabaseClient.js';

// Джерело даних задається змінною VITE_DATA_SOURCE:
//   supabase — автентифікація та замовлення в Supabase (за замовчуванням, якщо задано ключі);
//   mock     — локальний демо-режим (localStorage), не потребує бекенду;
//   api      — замовлення через REST-API (VITE_API_BASE_URL), автентифікація локальна.
const requested = String(import.meta.env?.VITE_DATA_SOURCE ?? '').trim().toLowerCase();
const apiBaseUrl = String(import.meta.env?.VITE_API_BASE_URL ?? '').trim();

function resolveDataSource() {
  if (requested === 'mock') return 'mock';

  if (requested === 'api') {
    if (apiBaseUrl) return 'api';
    console.warn('VITE_DATA_SOURCE=api, але VITE_API_BASE_URL не задано. Увімкнено демо-режим (mock).');
    return 'mock';
  }

  if (requested === '' || requested === 'supabase') {
    if (isSupabaseConfigured) return 'supabase';
    console.warn(
      'Supabase не налаштовано (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY). Увімкнено демо-режим (mock).'
    );
    return 'mock';
  }

  throw new Error(
    `Непідтримуване значення VITE_DATA_SOURCE: "${requested}". Допустимо: supabase, mock, api.`
  );
}

export const dataSource = resolveDataSource();
export const apiBase = apiBaseUrl;
