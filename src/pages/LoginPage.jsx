import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import PageHeading from '../components/ui/PageHeading.jsx';
import FormField from '../components/ui/FormField.jsx';
import AppButton from '../components/ui/AppButton.jsx';
import useAuth from '../hooks/useAuth.js';
import { validateLogin } from '../domain/authValidation.js';
import { safeRedirectPath } from '../domain/redirect.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const redirectTo = safeRedirectPath(location.state?.from);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [operationError, setOperationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setOperationError('');
    setErrors({});

    const validation = validateLogin({ email, password });
    if (!validation.ok) {
      setErrors(validation.errors || {});
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await login(validation.value);

      if (result.ok) {
        navigate(redirectTo, { replace: true });
      } else if (result.errors && Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
      } else {
        setOperationError(result.message || 'Невірний email або пароль.');
      }
    } catch {
      setOperationError('Сталася помилка. Спробуйте пізніше.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <PageHeading title="Вхід" className="page-title-center" />

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {operationError && <p role="alert" className="field-error form-message">{operationError}</p>}

        <FormField id="login-input" label="Електронна пошта" error={errors.email}>
          <input
            id="login-input" type="email" autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)} disabled={isSubmitting}
          />
        </FormField>

        <FormField id="login-password" label="Пароль" error={errors.password}>
          <input
            id="login-password" type="password" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)} disabled={isSubmitting}
          />
        </FormField>

        <div className="form-actions form-actions--spaced">
          <AppButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Вхід...' : 'Увійти'}
          </AppButton>
        </div>

        <p className="auth-form__switch">
          Ще немає акаунту? <Link to="/register">Зареєструватися</Link>
        </p>
      </form>
    </div>
  );
}
