export const CategoriesChart = ({ categories }) => {
  const entries = categories ? Object.entries(categories) : [];

  if (!entries.length) {
    return (
      <div className="border rounded p-4 bg-white mb-6">
        <h2 className="text-lg font-semibold mb-3">
          Проверенные объявления по категориям
        </h2>
        <div className="text-sm text-gray-600">Нет данных</div>
      </div>
    );
  }

  const maxValue = Math.max(...entries.map(([, value]) => value));

  return (
    <div className="border-2 rounded p-4 bg-white mb-6">
      <h2 className="text-lg font-semibold mb-3">
        Проверенные объявления по категориям
      </h2>
      <div className="space-y-2">
        {entries.map(([name, value]) => {
          const width = maxValue > 0 ? (value / maxValue) * 100 : 0;
          return (
            <div key={name} className="text-sm">
              <div className="flex justify-between mb-1">
                <span>{name}</span>
                <span>{value}</span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded">
                <div
                  className="h-full bg-blue-400 rounded"
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
