const PHONE_RE = /^\+380\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Поле телефону завжди починається з +380 і містить не більше 9 цифр після нього.
export function normalizePhone(value) {
  let text = String(value ?? '');
  if (!text.startsWith('+380')) text = '+380';
  const digits = text.replace(/\D/g, '').slice(3, 12);
  return `+380${digits}`;
}

function validateName(name, errors) {
  if (name.length < 2 || name.length > 50) {
    errors.name = "Ім'я має містити від 2 до 50 символів.";
  }
}

export function validateRegister(input) {
  const errors = {};
  const name = (input.name ?? '').trim();
  const surname = (input.surname ?? '').trim();
  const phone = (input.phone ?? '').trim();
  const email = (input.email ?? '').trim();
  const password = input.password ?? '';
  const confirm = input.confirm ?? '';

  validateName(name, errors);
  if (surname.length > 50) {
    errors.surname = 'Прізвище занадто довге.';
  }
  if (!PHONE_RE.test(phone)) {
    errors.phone = 'Введіть номер у форматі +380XXXXXXXXX (9 цифр після +380).';
  }
  if (!EMAIL_RE.test(email) || email.length > 100) {
    errors.email = 'Некоректна електронна пошта.';
  }
  if (password.length < 6 || password.length > 50) {
    errors.password = 'Пароль має містити від 6 до 50 символів.';
  }
  if (password !== confirm) {
    errors.confirm = 'Паролі не співпадають.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    errors: {},
    value: { name, surname, phone, email, password },
  };
}

// Вхід виконується за електронною поштою (Supabase Auth). Телефон зберігається лише в профілі.
export function validateLogin(input) {
  const errors = {};
  const email = (input.email ?? '').trim();
  const password = input.password ?? '';

  if (email.length === 0) {
    errors.email = 'Введіть електронну пошту.';
  } else if (!EMAIL_RE.test(email)) {
    errors.email = 'Введіть коректну електронну пошту.';
  }

  if (password.length === 0) {
    errors.password = 'Введіть пароль.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }
  return {
    ok: true,
    errors: {},
    value: { email, password },
  };
}

export function validateProfile(input) {
  const errors = {};
  const name = (input.name ?? '').trim();
  const surname = (input.surname ?? '').trim();
  const phone = (input.phone ?? '').trim();

  validateName(name, errors);
  if (surname.length > 50) {
    errors.surname = 'Прізвище занадто довге.';
  }
  if (!PHONE_RE.test(phone)) {
    errors.phone = 'Введіть номер у форматі +380XXXXXXXXX (9 цифр після +380).';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, errors: {}, value: { name, surname, phone } };
}
