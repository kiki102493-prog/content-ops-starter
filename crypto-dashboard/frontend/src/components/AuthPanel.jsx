import { useState } from 'react';

const AuthPanel = ({ onSignup, onLogin, loading, error }) => {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', displayName: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (mode === 'signup') {
      onSignup(form);
    } else {
      onLogin({ email: form.email, password: form.password });
    }
  };

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {mode === 'signup' ? 'Create Account' : 'Member Login'}
        </h3>
        <button
          type="button"
          onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
          className="text-xs font-semibold text-indigo-500"
        >
          {mode === 'signup' ? 'Have an account?' : 'New here?'}
        </button>
      </div>
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        {mode === 'signup' && (
          <div>
            <label className="text-xs font-semibold">Display Name</label>
            <input
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900"
              value={form.displayName}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, displayName: event.target.value }))
              }
              required
            />
          </div>
        )}
        <div>
          <label className="text-xs font-semibold">Email</label>
          <input
            type="email"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
        </div>
        <div>
          <label className="text-xs font-semibold">Password</label>
          <input
            type="password"
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900"
            value={form.password}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, password: event.target.value }))
            }
            required
          />
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Please wait...' : mode === 'signup' ? 'Create account' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default AuthPanel;
