import { motion, AnimatePresence } from 'framer-motion';

const CoinModal = ({ coin, onClose }) => (
  <AnimatePresence>
    {coin && (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="glass-panel w-full max-w-lg p-6"
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl font-semibold">{coin.symbol}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Price snapshot and daily stats
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Close
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase text-slate-500">Last Price</p>
              <p className="text-lg font-semibold">${coin.lastPrice.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500">24h Change</p>
              <p
                className={`text-lg font-semibold ${
                  coin.priceChangePercent >= 0 ? 'text-emerald-500' : 'text-rose-500'
                }`}
              >
                {coin.priceChangePercent.toFixed(2)}%
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500">Day High</p>
              <p className="text-lg font-semibold">${coin.highPrice.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-slate-500">Day Low</p>
              <p className="text-lg font-semibold">${coin.lowPrice.toLocaleString()}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default CoinModal;
