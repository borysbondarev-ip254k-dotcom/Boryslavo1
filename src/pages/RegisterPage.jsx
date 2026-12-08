import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';
import FormField from '../components/ui/FormField.jsx';
import AppButton from '../components/ui/AppButton.jsx';
import useAuth from '../hooks/useAuth.js';
import { normalizePhone, validateRegister } from '../domain/authValidation.js';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '', surname: '', phone: '+380', email: '', password: '', confirm: '',
  });

  const [errors, setErrors] = useState({});
  const [operationError, setOperationError] = useState('');
  const [info, setInfo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setOperationError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setOperationError('');
    setInfo('');
    setErrors({});

    const validation = validateRegister(formData);
    if (!validation.ok) {
      setErrors(validation.errors || {});
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await register(validation.value);

      if (result.ok) {
        navigate('/', { replace: true });
      } else if (result.needsEmailConfirmation) {
        setInfo(result.message);
      } else if (result.errors && Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
      } else {
        setOperationError(result.message || 'Не вдалося зареєструватися.');
      }
    } catch {
      setOperationError('Сталася непередбачувана помилка.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <PageHeading title="Реєстрація" className="page-title-center" />

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {operationError && <p role="alert" className="field-error form-message">{operationError}</p>}
        {info && <p role="status" className="form-success form-message">{info}</p>}

        <FormField id="reg-name" label="Ім'я" error={errors.name}>
          <input
            id="reg-name" type="text" autoComplete="given-name"
            value={formData.name} onChange={(e) => handleChange('name', e.target.value)} disabled={isSubmitting}
          />
        </FormField>

        <FormField id="reg-surname" label="Прізвище (необов'язково)" error={errors.surname}>
          <input
            id="reg-surname" type="text" autoComplete="family-name"
            value={formData.surname} onChange={(e) => handleChange('surname', e.target.value)} disabled={isSubmitting}
          />
        </FormField>

        <FormField id="reg-phone" label="Номер телефону" hint="Формат: +380XXXXXXXXX" error={errors.phone}>
          <input
            id="reg-phone" type="tel" autoComplete="tel" maxLength={13}
            value={formData.phone} onChange={(e) => handleChange('phone', normalizePhone(e.target.value))}
            disabled={isSubmitting}
          />
        </FormField>

        <FormField id="reg-email" label="Електронна пошта" error={errors.email}>
          <input
            id="reg-email" type="email" autoComplete="email"
            value={formData.email} onChange={(e) => handleChange('email', e.target.value)} disabled={isSubmitting}
          />
        </FormField>

        <FormField id="reg-password" label="Пароль" hint="Від 6 до 50 символів." error={errors.password}>
          <input
            id="reg-password" type="password" autoComplete="new-password"
            value={formData.password} onChange={(e) => handleChange('password', e.target.value)} disabled={isSubmitting}
          />
        </FormField>

        <FormField id="reg-confirm" label="Підтвердіть пароль" error={errors.confirm}>
          <input
            id="reg-confirm" type="password" autoComplete="new-password"
            value={formData.confirm} onChange={(e) => handleChange('confirm', e.target.value)} disabled={isSubmitting}
          />
        </FormField>

        <div className="form-actions form-actions--spaced">
          <AppButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Реєстрація...' : 'Зареєструватися'}
          </AppButton>
        </div>

        <p className="auth-form__switch">
          Вже маєте акаунт? <Link to="/login">Увійти</Link>
        </p>
      </form>
    </div>
  );
}
