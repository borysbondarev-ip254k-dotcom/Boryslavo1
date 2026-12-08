import { useState } from 'react';
import { Link } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';
import FormField from '../components/ui/FormField.jsx';
import AppButton from '../components/ui/AppButton.jsx';
import useAuth from '../hooks/useAuth.js';
import { normalizePhone, validateProfile } from '../domain/authValidation.js';

// Сторінка профілю: маршрут /profile (доступна лише авторизованим — див. App.jsx)
export default function ProfilePage() {
  const { user, updateProfile } = useAuth();

  const [form, setForm] = useState(() => ({
    name: user?.name ?? '',
    surname: user?.surname ?? '',
    phone: user?.phone || '+380',
  }));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [operationError, setOperationError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setMessage('');
    setOperationError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    setOperationError('');

    const validation = validateProfile(form);
    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});

    setIsSaving(true);
    try {
      const result = await updateProfile(validation.value);
      if (result.ok) setMessage('Профіль оновлено.');
      else setOperationError(result.message || 'Не вдалося зберегти зміни.');
    } catch {
      setOperationError('Сталася помилка. Спробуйте пізніше.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="profile-page">
      <PageHeading title="Мій профіль" className="page-title-center" />

      <section className="profile-card" aria-labelledby="profile-data-title">
        <h2 id="profile-data-title">Особисті дані</h2>
        <p className="profile-card__email">
          Електронна пошта: <strong>{user.email}</strong>
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {operationError && <p role="alert" className="field-error">{operationError}</p>}
          {message && <p role="status" className="form-success">{message}</p>}

          <FormField id="profile-name" label="Ім'я" error={errors.name}>
            <input
              id="profile-name" type="text" autoComplete="given-name"
              value={form.name} disabled={isSaving}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </FormField>

          <FormField id="profile-surname" label="Прізвище (необов'язково)" error={errors.surname}>
            <input
              id="profile-surname" type="text" autoComplete="family-name"
              value={form.surname} disabled={isSaving}
              onChange={(e) => handleChange('surname', e.target.value)}
            />
          </FormField>

          <FormField id="profile-phone" label="Номер телефону" hint="Формат: +380XXXXXXXXX" error={errors.phone}>
            <input
              id="profile-phone" type="tel" autoComplete="tel" maxLength={13}
              value={form.phone} disabled={isSaving}
              onChange={(e) => handleChange('phone', normalizePhone(e.target.value))}
            />
          </FormField>

          <div className="form-actions form-actions--spaced">
            <AppButton type="submit" disabled={isSaving}>
              {isSaving ? 'Збереження…' : 'Зберегти зміни'}
            </AppButton>
          </div>
        </form>

        <p className="profile-card__links">
          <Link to="/orders">Мої замовлення</Link> · <Link to="/orders/new">Створити замовлення</Link>
        </p>
      </section>
    </div>
  );
}
