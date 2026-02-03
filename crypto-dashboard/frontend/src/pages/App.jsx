import { useEffect, useMemo, useState } from 'react';
import Header from '../components/Header.jsx';
import StatCard from '../components/StatCard.jsx';
import CoinTable from '../components/CoinTable.jsx';
import CoinChart from '../components/CoinChart.jsx';
import CoinModal from '../components/CoinModal.jsx';
import AuthPanel from '../components/AuthPanel.jsx';
import PortfolioSummary from '../components/PortfolioSummary.jsx';
import ActionToast from '../components/ActionToast.jsx';
import { useTheme } from '../utils/theme.js';
import {
  fetchTopCoins,
  fetchKlines,
  signup,
  login,
  fetchMe,
  addToWatchlist,
  fetchWatchlist
} from '../api/cryptoApi.js';

const REFRESH_INTERVAL = Number(import.meta.env.VITE_REFRESH_INTERVAL_MS) || 8000;

const App = () => {
  const { theme, setTheme } = useTheme();
  const [coins, setCoins] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [toast, setToast] = useState('');

  const topGainer = useMemo(() => {
    if (!coins.length) return null;
    return [...coins].sort((a, b) => b.priceChangePercent - a.priceChangePercent)[0];
  }, [coins]);

  const topLoser = useMemo(() => {
    if (!coins.length) return null;
    return [...coins].sort((a, b) => a.priceChangePercent - b.priceChangePercent)[0];
  }, [coins]);

  const loadCoins = async () => {
    const data = await fetchTopCoins();
    setCoins(data);
    if (!selectedCoin && data.length) {
      setSelectedCoin(data[0]);
    }
  };

  const loadChart = async (symbol) => {
    const data = await fetchKlines(symbol, '1h', 24);
    setChartData(data);
  };

  const loadUser = async () => {
    const currentUser = await fetchMe();
    setUser(currentUser);
    if (currentUser) {
      const watchlistPayload = await fetchWatchlist();
      setWatchlist(watchlistPayload.watchlist || []);
    }
  };

  useEffect(() => {
    // Load initial market data and user session on first render.
    loadCoins();
    loadUser();

    // Refresh live prices on a fixed interval (default: every 8s).
    const interval = setInterval(loadCoins, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (selectedCoin) {
      loadChart(selectedCoin.symbol);
    }
    if (!selectedCoin) return undefined;

    // Refresh chart data for the selected coin on the same interval as prices.
    const interval = setInterval(() => loadChart(selectedCoin.symbol), REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [selectedCoin]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = setTimeout(() => setToast(''), 3000);
    return () => clearTimeout(timeout);
  }, [toast]);

  const handleAction = async (action, coin) => {
    if (action === 'Track') {
      if (!user) {
        setToast('Login required to track coins.');
        return;
      }
      const payload = await addToWatchlist(coin.symbol);
      setWatchlist(payload.watchlist || []);
      setToast(`${coin.symbol} added to watchlist.`);
      return;
    }

    setToast(`${action} action clicked for ${coin.symbol}.`);
  };

  const handleSignup = async (form) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const currentUser = await signup(form);
      setUser(currentUser);
      setToast('Account created successfully.');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (form) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const currentUser = await login(form);
      setUser(currentUser);
      const watchlistPayload = await fetchWatchlist();
      setWatchlist(watchlistPayload.watchlist || []);
      setToast('Welcome back!');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 px-6 pb-12 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      <div className="mx-auto max-w-6xl">
        <Header
          theme={theme}
          onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          user={user}
        />

        <section className="grid gap-4 md:grid-cols-3">
          <StatCard
            label="Market Mood"
            value={topGainer ? `${topGainer.symbol} +${topGainer.priceChangePercent.toFixed(2)}%` : '--'}
            helper="Top gainer in the last 24h"
          />
          <StatCard
            label="Biggest Dip"
            value={topLoser ? `${topLoser.symbol} ${topLoser.priceChangePercent.toFixed(2)}%` : '--'}
            helper="Largest 24h drop"
          />
          <StatCard
            label="Watchlist"
            value={watchlist.length}
            helper="Coins tracked in your portfolio"
          />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <CoinTable coins={coins} onSelect={setSelectedCoin} onAction={handleAction} />
          <div className="space-y-6">
            <CoinChart data={chartData} />
            <PortfolioSummary coins={coins} />
            {!user && (
              <AuthPanel
                onSignup={handleSignup}
                onLogin={handleLogin}
                loading={authLoading}
                error={authError}
              />
            )}
          </div>
        </section>
      </div>

      <CoinModal coin={selectedCoin} onClose={() => setSelectedCoin(null)} />
      <ActionToast message={toast} />
    </div>
  );
};

export default App;
