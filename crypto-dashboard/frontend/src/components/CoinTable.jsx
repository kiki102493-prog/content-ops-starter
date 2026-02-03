import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CoinTable = ({ coins, onSelect, onAction }) => (
  <div className="glass-panel overflow-hidden">
    <div className="flex items-center justify-between border-b border-white/20 px-6 py-4 dark:border-slate-700/50">
      <h2 className="text-lg font-semibold">Top 10 Coins</h2>
      <p className="text-xs text-slate-500 dark:text-slate-400">Live from Binance</p>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-white/40 text-xs uppercase text-slate-500 dark:bg-slate-900/40 dark:text-slate-400">
          <tr>
            <th className="px-6 py-3">Symbol</th>
            <th className="px-6 py-3">Price</th>
            <th className="px-6 py-3">24h</th>
            <th className="px-6 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => {
            const positive = coin.priceChangePercent >= 0;
            return (
              <motion.tr
                key={coin.symbol}
                whileHover={{ scale: 1.01 }}
                className="border-b border-white/20 dark:border-slate-700/50"
              >
                <td className="px-6 py-4 font-semibold">
                  <button
                    type="button"
                    onClick={() => onSelect(coin)}
                    className="flex items-center gap-2 text-left"
                  >
                    {coin.symbol}
                    {positive ? (
                      <ArrowUpRight className="text-emerald-500" size={16} />
                    ) : (
                      <ArrowDownRight className="text-rose-500" size={16} />
                    )}
                  </button>
                </td>
                <td className="px-6 py-4">${coin.lastPrice.toLocaleString()}</td>
                <td
                  className={`px-6 py-4 font-semibold ${
                    positive ? 'text-emerald-500' : 'text-rose-500'
                  }`}
                >
                  {coin.priceChangePercent.toFixed(2)}%
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    {['Buy', 'Sell', 'Track'].map((action) => (
                      <button
                        key={action}
                        type="button"
                        onClick={() => onAction(action, coin)}
                        className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-900 hover:text-white dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-200 dark:hover:text-slate-900"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </td>
              </motion.tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export default CoinTable;
