import { supabase } from './supabaseClient.js';
import { ServiceError } from './ServiceError.js';

// Таблиця orders і політики доступу (RLS) описані у docs/supabase-schema.sql.
async function requireUser() {
  const { data } = await supabase.auth.getUser();
  if (!data?.user) throw new ServiceError('Не авторизовано', { code: 'AUTH' });
  return data.user;
}

function fail(error) {
  throw new ServiceError(error.message, { code: 'DB_ERROR' });
}

export const supabaseOrderService = {
  async getAll({ signal } = {}) {
    await requireUser();

    let query = supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (signal) query = query.abortSignal(signal);

    const { data, error } = await query;
    if (error) fail(error);
    return data;
  },

  async getById(id, { signal } = {}) {
    await requireUser();

    let query = supabase.from('orders').select('*').eq('id', id);
    if (signal) query = query.abortSignal(signal);

    const { data, error } = await query.maybeSingle();
    if (error) fail(error);
    if (!data) throw new ServiceError('Замовлення не знайдено.', { code: 'NOT_FOUND' });
    return data;
  },

  async create(input) {
    const user = await requireUser();

    const { data, error } = await supabase
      .from('orders')
      .insert([{ ...input, user_id: user.id }])
      .select()
      .single();
    if (error) fail(error);
    return data;
  },

  async update(id, input) {
    await requireUser();

    const { data, error } = await supabase
      .from('orders')
      .update(input)
      .eq('id', id)
      .select()
      .single();
    if (error) fail(error);
    return data;
  },

  async delete(id) {
    await requireUser();

    const { error } = await supabase.from('orders').delete().eq('id', id);
    if (error) fail(error);
  },
};
