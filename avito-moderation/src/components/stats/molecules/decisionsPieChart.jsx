import { LegendItem } from "../atoms/legendItem";

export const DecisionsPieChart = ({ decisions, totalReviewed }) => {
  if (!decisions) {
    return (
      <div className="border-2 rounded p-4 bg-white flex flex-col items-center">
        <h2 className="text-lg font-semibold mb-3">Распределение решений</h2>
        <div className="text-sm text-gray-600">Нет данных</div>
      </div>
    );
  }

  const approved = decisions.approved ?? 0;
  const rejected = decisions.rejected ?? 0;
  const requestChanges = decisions.requestChanges ?? 0;

  const approvedEnd = approved;
  const rejectedEnd = approved + rejected;

  const pieStyle = {
    backgroundImage: `conic-gradient(
      #22c55e 0 ${approvedEnd}%,
      #ef4444 ${approvedEnd}% ${rejectedEnd}%,
      #facc15 ${rejectedEnd}% 100%
    )`,
  };

  return (
    <div className="border-2 rounded p-4 bg-white flex flex-col items-center">
      <h2 className="text-lg font-semibold mb-3">Распределение решений</h2>

      <div className="relative w-40 h-40 mb-4">
        <div className="w-full h-full rounded-full" style={pieStyle} />
        <div className="absolute inset-6 bg-white rounded-full flex items-center justify-center">
          <div className="text-xs text-center">
            Всего решений
            <br />
            <span className="font-bold">{totalReviewed}</span>
          </div>
        </div>
      </div>

      <ul className="space-y-1 self-start">
        <LegendItem
          colorClass="bg-green-500"
          label="Одобрено"
          value={`${approved.toFixed(1)}%`}
        />
        <LegendItem
          colorClass="bg-red-500"
          label="Отклонено"
          value={`${rejected.toFixed(1)}%`}
        />
        <LegendItem
          colorClass="bg-yellow-400"
          label="На доработку"
          value={`${requestChanges.toFixed(1)}%`}
        />
      </ul>
    </div>
  );
};
