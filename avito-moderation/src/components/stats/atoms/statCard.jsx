export const StatCard = ({ title, value, extra }) => (
  <div className="border-2 rounded p-4 bg-white">
    <div className="text-sm text-gray-600 mb-1">{title}</div>
    <div className="text-2xl font-bold mb-1">{value}</div>
    {extra && <div className="text-xs text-gray-500">{extra}</div>}
  </div>
);
