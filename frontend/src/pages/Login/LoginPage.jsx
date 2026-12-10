import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FormInput from '../../components/FormInput';
import Button from '../../components/Button';
import ErrorMessage from '../../components/ErrorMessage';

export default function LoginPage() {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [infoNotice, setInfoNotice] = useState('');

  const validate = () => {
    if (mode === 'signup' && !name.trim()) {
      return 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      return 'Please enter your email address.';
    }
    if (!emailPattern.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!password) {
      return 'Please enter your password.';
    }
    if (password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError('');
    setInfoNotice('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      if (mode === 'signup') {
        await signUp({ name, email, password });
      } else {
        await signIn({ email, password, rememberMe });
      }
      setPassword('');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err?.message || 'Unable to sign in. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    setError('');
    setInfoNotice(
      'Password reset requires backend authentication endpoints (not yet connected). In Demo Mode, sign in with any valid email and a 6+ character password.'
    );
  };

  const handleToggleMode = () => {
    setError('');
    setInfoNotice('');
    setMode((prev) => (prev === 'signin' ? 'signup' : 'signin'));
  };

  return (
    <div className="min-h-screen bg-light-background text-light-on-background flex flex-col justify-between p-gutter-md sm:p-gutter-lg">
      <div className="flex-1 flex items-center justify-center py-8">
        <div className="w-full max-w-[440px] flex flex-col gap-gutter-lg">
          {/* Brand Header */}
          <div className="flex items-center justify-center gap-2.5">
            <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                description
              </span>
            </div>
            <span className="font-headline text-headline-md text-light-on-surface">
              BriefReady AI
            </span>
          </div>

          {/* Auth Card */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            <div>
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                {mode === 'signin' ? 'Welcome back' : 'Create your workspace'}
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                {mode === 'signin'
                  ? 'Sign in to turn client requests into clear, structured project briefs.'
                  : 'Set up a demo profile to preview BriefReady AI workflows.'}
              </p>
            </div>

            {/* Clear Demo Mode Notice */}
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-light-primary-tint/70 border border-light-primary/20 text-light-on-primary-tint">
              <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                info
              </span>
              <p className="font-body text-body-sm">
                <strong>Frontend Demo Mode:</strong> Backend authentication endpoints are not yet active. Enter any valid email and password (6+ chars) to preview the app—passwords are never stored.
              </p>
            </div>

            <ErrorMessage message={error} onDismiss={() => setError('')} />

            {infoNotice && (
              <div
                role="status"
                className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface-variant"
              >
                {infoNotice}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              {mode === 'signup' && (
                <FormInput
                  id="login-name"
                  label="Full name"
                  type="text"
                  icon="person"
                  placeholder="Alex Rivera"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting}
                />
              )}

              <FormInput
                id="login-email"
                label="Email address"
                type="email"
                icon="mail"
                placeholder="alex@studionorth.co"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="login-password" className="font-body text-label-lg text-light-on-surface">
                    Password
                  </label>
                  {mode === 'signin' && (
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="font-body text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-light-outline absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                    placeholder="Enter at least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-10 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 inline-flex items-center justify-center w-7 h-7 rounded text-light-outline hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {mode === 'signin' && (
                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none mt-0.5">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isSubmitting}
                    className="w-4 h-4 rounded border-light-outline text-light-primary focus:ring-light-primary cursor-pointer"
                  />
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Remember my demo profile on this device
                  </span>
                </label>
              )}

              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full mt-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="material-symbols-outlined text-[18px] animate-spin" aria-hidden="true">
                      progress_activity
                    </span>
                    <span>{mode === 'signin' ? 'Signing in...' : 'Creating workspace...'}</span>
                  </>
                ) : (
                  <>
                    <span>{mode === 'signin' ? 'Sign in' : 'Create demo account'}</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </>
                )}
              </Button>
            </form>

            <div className="pt-4 border-t border-light-outline-variant text-center">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {mode === 'signin' ? "Don't have an account?" : 'Already have a profile?'}{' '}
                <button
                  type="button"
                  onClick={handleToggleMode}
                  className="font-medium text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
                >
                  {mode === 'signin' ? 'Create an account' : 'Sign in instead'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center py-3">
        <p className="font-body text-body-sm text-light-outline">
          BriefReady AI · Client Request Analysis &amp; Project Brief Workspace
        </p>
      </footer>
    </div>
  );
}
