import { supabase } from './supabaseClient.js';

function formatUser(supabaseUser) {
  if (!supabaseUser) return null;
  return {
    id: supabaseUser.id,
    email: supabaseUser.email,
    name: supabaseUser.user_metadata?.name || '',
    surname: supabaseUser.user_metadata?.surname || '',
    phone: supabaseUser.user_metadata?.phone || '',
  };
}

function translateError(message = '') {
  const text = message.toLowerCase();
  if (text.includes('already registered')) return 'Користувач із такою поштою вже зареєстрований.';
  if (text.includes('email not confirmed')) {
    return 'Підтвердіть електронну пошту, перейшовши за посиланням у листі.';
  }
  if (text.includes('password')) return 'Пароль не відповідає вимогам безпеки.';
  return message || 'Помилка мережі.';
}

// Контракт сервісу автентифікації (спільний для supabase та mock):
//   getSession(), onChange(cb), register(), login(), logout(), updateProfile()
export const supabaseAuthService = {
  async getSession() {
    const { data } = await supabase.auth.getSession();
    return formatUser(data?.session?.user);
  },

  onChange(callback) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(formatUser(session?.user));
    });
    return () => data.subscription.unsubscribe();
  },

  async register({ name, surname, phone, email, password }) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name, surname, phone } },
      });
      if (error) return { ok: false, message: translateError(error.message), errors: {} };

      // Якщо сесії немає — у Supabase увімкнено підтвердження пошти.
      if (!data.session) {
        return {
          ok: false,
          needsEmailConfirmation: true,
          message: 'Реєстрація успішна. Підтвердіть електронну пошту за посиланням у листі, після чого увійдіть.',
          errors: {},
        };
      }
      return { ok: true, user: formatUser(data.user) };
    } catch (error) {
      return { ok: false, message: translateError(error?.message), errors: {} };
    }
  },

  async login({ email, password }) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        const known = error.message?.toLowerCase().includes('email not confirmed');
        return {
          ok: false,
          message: known ? translateError(error.message) : 'Невірний email або пароль.',
          errors: {},
        };
      }
      return { ok: true, user: formatUser(data.user) };
    } catch (error) {
      return { ok: false, message: translateError(error?.message), errors: {} };
    }
  },

  async logout() {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.warn('Помилка виходу:', error?.message);
    }
  },

  async updateProfile({ name, surname, phone }) {
    try {
      const { data, error } = await supabase.auth.updateUser({ data: { name, surname, phone } });
      if (error) return { ok: false, message: translateError(error.message), errors: {} };
      return { ok: true, user: formatUser(data.user) };
    } catch (error) {
      return { ok: false, message: translateError(error?.message), errors: {} };
    }
  },
};
