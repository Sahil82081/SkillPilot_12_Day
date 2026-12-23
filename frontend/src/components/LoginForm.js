import { useState } from 'react';

const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'password123';

function LoginForm({ onLogin, isSubmitting, error, sessionMessage }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setValidationError('Please enter both username and password.');
      return;
    }
    setValidationError('');
    await onLogin(trimmedUser, password);
  };

  const handleFillDemo = () => {
    setUsername(DEMO_USERNAME);
    setPassword(DEMO_PASSWORD);
    setValidationError('');
  };

  const alertMessage = validationError || error || sessionMessage;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col justify-center py-6 sm:py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="mb-6 text-center">
          <div
            className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-700 text-white shadow-sm"
            aria-hidden="true"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sign in to Todo Manager</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Authenticate to receive a JWT token and access your protected tasks.
          </p>
        </div>

        {alertMessage && (
          <div
            className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${
              validationError || error
                ? 'border-red-300 bg-red-50 text-red-900'
                : 'border-amber-300 bg-amber-50 text-amber-900'
            }`}
            role="alert"
          >
            {alertMessage}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="login-username" className="mb-1.5 block text-sm font-semibold text-slate-800">
              Username
            </label>
            <input
              id="login-username"
              type="text"
              autoComplete="username"
              placeholder="Enter username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (validationError) setValidationError('');
              }}
              disabled={isSubmitting}
              className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-500 transition focus:border-indigo-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700/20 disabled:cursor-not-allowed disabled:opacity-65"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-semibold text-slate-800">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (validationError) setValidationError('');
                }}
                disabled={isSubmitting}
                className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 pr-16 text-base text-slate-900 placeholder:text-slate-500 transition focus:border-indigo-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700/20 disabled:cursor-not-allowed disabled:opacity-65"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-indigo-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-xs text-slate-700">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-semibold text-indigo-900">Demo static account</p>
              <p className="mt-0.5">
                Username: <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-slate-900">{DEMO_USERNAME}</code>{' '}
                &middot; Password:{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-slate-900">{DEMO_PASSWORD}</code>
              </p>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              disabled={isSubmitting}
              className="rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 disabled:opacity-60"
            >
              Fill demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
