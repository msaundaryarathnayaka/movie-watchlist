import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import ErrorMessage from '../components/ErrorMessage';
import FormField from '../components/FormField';
import PageHeader from '../components/PageHeader';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';
import { getErrorMessage } from '../utils/getErrorMessage';
import { validateLogin, type LoginValues } from '../utils/validation';

interface LoginLocationState {
  from?: string;
  message?: string;
}

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as LoginLocationState | null;
  const redirectTo = locationState?.from ?? '/movies';

  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const sessionExpired = useAuthStore(
    (state) => state.token !== null && !selectIsAuthenticated(state),
  );

  const [values, setValues] = useState<LoginValues>({ username: '', password: '' });
  const [touched, setTouched] = useState({ username: false, password: false });
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = validateLogin(values);
  const isValid = Object.keys(errors).length === 0;

  // Already logged in? No need to show the form.
  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    const { name } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ username: true, password: true });
    if (!isValid) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await login(values.username, values.password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <PageHeader title="Log in" />

      {locationState?.message && (
        <p className="alert alert-success" role="status">
          {locationState.message}
        </p>
      )}
      {sessionExpired && (
        <p className="alert alert-info" role="status">
          Your session has expired. Please log in again.
        </p>
      )}
      <p className="alert alert-info">
        Demo account (not real): username <strong>demo</strong>, password{' '}
        <strong>watchlist123</strong>
      </p>

      {submitError && <ErrorMessage title="Login failed" message={submitError} />}

      <form className="form card" noValidate onSubmit={handleSubmit}>
        <FormField
          id="username"
          label="Username"
          required
          error={touched.username ? errors.username : undefined}
        >
          {(field) => (
            <input
              {...field}
              name="username"
              type="text"
              autoComplete="username"
              className="input"
              value={values.username}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </FormField>

        <FormField
          id="password"
          label="Password"
          required
          error={touched.password ? errors.password : undefined}
        >
          {(field) => (
            <input
              {...field}
              name="password"
              type="password"
              autoComplete="current-password"
              className="input"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </FormField>

        <Button type="submit" disabled={!isValid} isLoading={isSubmitting} loadingText="Logging in…">
          Log in
        </Button>
      </form>
    </section>
  );
}

export default LoginPage;