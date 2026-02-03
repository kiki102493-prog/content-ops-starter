const PortfolioSummary = ({ coins }) => {
  const averageChange = coins.length
    ? coins.reduce((sum, coin) => sum + coin.priceChangePercent, 0) / coins.length
    : 0;

  const trend = averageChange >= 0 ? 'Positive' : 'Negative';
  const trendColor = averageChange >= 0 ? 'text-emerald-500' : 'text-rose-500';

  return (
    <div className="glass-panel p-6">
      <h3 className="text-lg font-semibold">Portfolio Pulse</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Average 24h change across tracked coins
      </p>
      <div className="mt-4">
        <p className={`text-3xl font-semibold ${trendColor}`}>
          {averageChange.toFixed(2)}%
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">Trend: {trend}</p>
      </div>
    </div>
  );
};

export default PortfolioSummary;
