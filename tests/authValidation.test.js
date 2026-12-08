import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizePhone, validateRegister, validateLogin, validateProfile,
} from '../src/domain/authValidation.js';

const validRegistration = {
  name: 'Іван', surname: 'Петренко', phone: '+380671234567',
  email: 'ivan@example.com', password: 'secret1', confirm: 'secret1',
};

test('normalizePhone: завжди починається з +380 і має до 9 цифр', () => {
  assert.equal(normalizePhone(''), '+380');
  assert.equal(normalizePhone('0671234567'), '+380');
  assert.equal(normalizePhone('+38067'), '+38067');
  assert.equal(normalizePhone('+3806712345678999'), '+380671234567');
  assert.equal(normalizePhone('+380 67-123-45-67'), '+380671234567');
});

test('validateRegister: коректні дані проходять і обрізаються пробіли', () => {
  const result = validateRegister({ ...validRegistration, name: '  Іван  ' });
  assert.equal(result.ok, true);
  assert.equal(result.value.name, 'Іван');
  assert.equal('confirm' in result.value, false);
});

test('validateRegister: повертає помилки для кожного некоректного поля', () => {
  const result = validateRegister({
    name: 'І', surname: 'x'.repeat(51), phone: '123', email: 'not-an-email',
    password: '123', confirm: '456',
  });
  assert.equal(result.ok, false);
  assert.deepEqual(Object.keys(result.errors).sort(), ['confirm', 'email', 'name', 'password', 'phone', 'surname']);
});

test('validateLogin: вхід лише за email', () => {
  assert.equal(validateLogin({ email: 'a@b.co', password: 'x' }).ok, true);

  const phone = validateLogin({ email: '+380671234567', password: 'x' });
  assert.equal(phone.ok, false);
  assert.ok(phone.errors.email);

  const empty = validateLogin({ email: '', password: '' });
  assert.equal(empty.ok, false);
  assert.ok(empty.errors.email && empty.errors.password);
});

test('validateProfile: перевіряє ім’я, прізвище і телефон', () => {
  assert.equal(validateProfile({ name: 'Марія', surname: '', phone: '+380501112233' }).ok, true);
  const bad = validateProfile({ name: '', surname: '', phone: '+38050' });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.name && bad.errors.phone);
});
