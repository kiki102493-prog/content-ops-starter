const StatCard = ({ label, value, helper }) => (
  <div className="glass-panel p-5">
    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
      {label}
    </p>
    <h3 className="mt-2 text-2xl font-semibold">{value}</h3>
    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{helper}</p>
  </div>
);

export default StatCard;
