import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ErrorMessage from '../../components/ErrorMessage';
import LoginIllustrationPanel from './LoginIllustrationPanel';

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

  const handleSocialClick = (provider) => {
    setError('');
    setInfoNotice(
      `${provider} SSO is not connected yet because backend OAuth endpoints are pending. Please sign in with your email and password above (Demo Mode).`
    );
  };

  const handleGuestLogin = async () => {
    if (isSubmitting) return;
    setError('');
    setIsSubmitting(true);
    try {
      await signIn({ email: 'guest@briefready.ai', password: 'guest', rememberMe: false });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to continue as guest.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleMode = () => {
    setError('');
    setInfoNotice('');
    setMode((prev) => (prev === 'signin' ? 'signup' : 'signin'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#C4E4DF] via-[#DCEFED] to-[#A9D8D1] flex items-center justify-center p-4 sm:p-6 lg:p-10 font-body antialiased">
      {/* Main Split White Rounded Container */}
      <div className="w-full max-w-[1040px] bg-white rounded-[24px] shadow-[0_24px_64px_-16px_rgba(0,65,60,0.22)] border border-white/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Form Column */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-10 lg:py-10 lg:px-10 flex flex-col justify-center">
          <button
            type="button"
            onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
            className="inline-flex items-center gap-1.5 w-fit mb-4 text-[13px] font-medium text-[#53636A] hover:text-[#005C55] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back</span>
          </button>

          {/* Brand Logo */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 w-fit mb-6 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55]"
          >
            <div className="w-9 h-9 rounded-lg bg-[#005C55] text-white flex items-center justify-center font-headline font-bold text-[19px] shadow-xs">
              B
            </div>
            <span className="font-headline text-[19px] font-bold text-[#17252B] tracking-tight">
              BriefReady AI
            </span>
          </Link>

          {/* Heading */}
          <div>
            <h1 className="font-headline text-[30px] font-bold text-[#17252B] leading-tight tracking-tight">
              {mode === 'signin' ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="font-body text-[14px] text-[#53636A] mt-1.5 leading-relaxed">
              {mode === 'signin'
                ? 'Sign in to turn client requests into clear, structured project briefs.'
                : 'Set up your demo workspace to start organizing client requirements.'}
            </p>
          </div>

          {/* Soft Teal Info Box */}
          <div className="mt-5 flex items-start gap-2.5 p-3 rounded-xl bg-[#E8F3F0]/80 border border-[#C6E1DA] text-[#17252B]">
            <span
              className="material-symbols-outlined text-[18px] text-[#005C55] mt-0.5 shrink-0"
              aria-hidden="true"
            >
              info
            </span>
            <p className="font-body text-[12.5px] leading-snug text-[#3C475A]">
              BriefReady AI helps you analyze, clarify, and structure project requirements with the power of AI.{' '}
              <span className="text-[#005C55] font-medium">(Demo Mode: no password stored)</span>
            </p>
          </div>

          <div className="mt-4 space-y-3">
            <ErrorMessage message={error} onDismiss={() => setError('')} />

            {infoNotice && (
              <div
                role="status"
                className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E2E4E9] font-body text-[12.5px] text-[#53636A]"
              >
                {infoNotice}
              </div>
            )}
          </div>

          {/* Login / Signup Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-4 flex flex-col gap-3.5">
            {mode === 'signup' && (
              <div className="flex flex-col gap-1">
                <label htmlFor="login-name" className="font-body text-[13px] font-semibold text-[#17252B]">
                  Full name
                </label>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-[#64748B] absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  >
                    person
                  </span>
                  <input
                    id="login-name"
                    type="text"
                    placeholder="Alex Rivera"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full rounded-lg border border-[#D8E0E4] bg-white pl-10 pr-3.5 py-2.5 font-body text-[14px] text-[#17252B] placeholder:text-[#94A3B8] focus:border-[#005C55] focus:ring-2 focus:ring-[#005C55]/20 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1">
              <label htmlFor="login-email" className="font-body text-[13px] font-semibold text-[#17252B]">
                Email address
              </label>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined text-[18px] text-[#64748B] absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  mail
                </span>
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full rounded-lg border border-[#D8E0E4] bg-white pl-10 pr-3.5 py-2.5 font-body text-[14px] text-[#17252B] placeholder:text-[#94A3B8] focus:border-[#005C55] focus:ring-2 focus:ring-[#005C55]/20 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="login-password" className="font-body text-[13px] font-semibold text-[#17252B]">
                  Password
                </label>
                {mode === 'signin' && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="font-body text-[12.5px] font-medium text-[#005C55] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] rounded cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined text-[18px] text-[#64748B] absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full rounded-lg border border-[#D8E0E4] bg-white pl-10 pr-10 py-2.5 font-body text-[14px] text-[#17252B] placeholder:text-[#94A3B8] focus:border-[#005C55] focus:ring-2 focus:ring-[#005C55]/20 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 inline-flex items-center justify-center w-7 h-7 rounded text-[#64748B] hover:text-[#17252B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {mode === 'signin' && (
              <label className="inline-flex items-center gap-2 cursor-pointer select-none mt-0.5">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isSubmitting}
                  className="w-4 h-4 rounded border-[#CBD5E1] text-[#005C55] focus:ring-[#005C55] cursor-pointer"
                />
                <span className="font-body text-[13px] text-[#53636A]">
                  Remember me
                </span>
              </label>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#005C55] hover:bg-[#004B46] text-white font-body text-[14.5px] font-semibold shadow-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="material-symbols-outlined text-[18px] animate-spin" aria-hidden="true">
                    progress_activity
                  </span>
                  <span>{mode === 'signin' ? 'Signing in...' : 'Creating account...'}</span>
                </>
              ) : (
                <>
                  <span>{mode === 'signin' ? 'Sign in' : 'Create account'}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleGuestLogin}
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#D4E0DC] bg-[#F7FAF9] hover:bg-[#E9F3F1] text-[#17252B] font-body text-[14px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-[#005C55]" aria-hidden="true">
                person_outline
              </span>
              <span>Continue as Guest</span>
            </button>
          </form>

          {/* Toggle Account Mode */}
          <div className="mt-5 pt-4 border-t border-[#E6ECEF] text-center">
            <p className="font-body text-[13px] text-[#53636A]">
              {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button
                type="button"
                onClick={handleToggleMode}
                className="font-semibold text-[#005C55] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] rounded cursor-pointer"
              >
                {mode === 'signin' ? 'Create an account' : 'Sign in'}
              </button>
            </p>
          </div>

          {/* OAuth Provider Icons (clearly labelled demo placeholders) */}
          <div className="mt-4 flex items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => handleSocialClick('Google')}
              aria-label="Sign in with Google"
              className="w-9 h-9 rounded-full border border-[#E2E4E9] bg-white hover:bg-[#FAF9F6] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => handleSocialClick('Microsoft')}
              aria-label="Sign in with Microsoft"
              className="w-9 h-9 rounded-full border border-[#E2E4E9] bg-white hover:bg-[#FAF9F6] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
                <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
                <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" />
                <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => handleSocialClick('GitHub')}
              aria-label="Sign in with GitHub"
              className="w-9 h-9 rounded-full border border-[#E2E4E9] bg-white hover:bg-[#FAF9F6] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005C55] cursor-pointer"
            >
              <svg className="w-4 h-4 text-[#17252B]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Visual Artwork Column */}
        <div className="lg:col-span-7">
          <LoginIllustrationPanel />
        </div>
      </div>
    </div>
  );
}
