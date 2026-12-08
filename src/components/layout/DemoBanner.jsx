import { dataSource } from '../../services/dataSource.js';

// Повідомляє, що застосунок працює без Supabase (локальний демо-режим).
export default function DemoBanner() {
  if (dataSource === 'supabase') return null;

  return (
    <p className="demo-banner" role="note">
      Демо-режим: акаунти й замовлення зберігаються лише у вашому браузері.
      Щоб підключити Supabase, задайте змінні середовища (див. README).
    </p>
  );
}
