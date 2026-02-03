import { motion, AnimatePresence } from 'framer-motion';

const ActionToast = ({ message }) => (
  <AnimatePresence>
    {message && (
      <motion.div
        className="fixed bottom-6 right-6 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
      >
        {message}
      </motion.div>
    )}
  </AnimatePresence>
);

export default ActionToast;
