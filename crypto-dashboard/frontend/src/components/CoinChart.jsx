import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

const formatTime = (timestamp) =>
  new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const CoinChart = ({ data }) => (
  <div className="glass-panel h-full p-6">
    <div className="mb-4">
      <h3 className="text-lg font-semibold">Market Pulse</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Latest 24 interval close prices
      </p>
    </div>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="openTime" tickFormatter={formatTime} />
          <YAxis domain={['auto', 'auto']} />
          <Tooltip
            contentStyle={{
              background: 'rgba(15, 23, 42, 0.9)',
              borderRadius: '12px',
              border: '1px solid rgba(148, 163, 184, 0.3)',
              color: '#fff'
            }}
            labelFormatter={formatTime}
          />
          <Line
            type="monotone"
            dataKey="close"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default CoinChart;
