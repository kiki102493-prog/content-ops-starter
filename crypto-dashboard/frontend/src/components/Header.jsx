import ThemeToggle from './ThemeToggle.jsx';

const Header = ({ theme, onToggleTheme, user }) => {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 py-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
          CryptoSphere
        </p>
        <h1 className="text-3xl font-semibold md:text-4xl">
          Real-Time Crypto Intelligence
        </h1>
        <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300">
          Track the hottest coins, manage your watchlist, and monitor performance with live
          market updates.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <div className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-xs font-semibold text-indigo-500">
          {user ? `Welcome, ${user.displayName}` : 'Guest Mode'}
        </div>
      </div>
    </header>
  );
};

export default Header;
