export const ActivityChart = ({ data }) => {
  if (!data || !data.length) {
    return (
      <div className="col-span-2 border rounded p-4 bg-white">
        <h2 className="text-lg font-semibold mb-3">
          Активность за период (по дням)
        </h2>
        <div className="text-sm text-gray-600">Нет данных</div>
      </div>
    );
  }

  const maxActivityValue = Math.max(
    ...data.map((d) => d.approved + d.rejected + d.requestChanges)
  );

  return (
    <div className="col-span-2 border-2 rounded p-4 bg-white">
      <h2 className="text-lg font-semibold mb-3">
        Активность за период (по дням)
      </h2>
      <div className="flex items-end gap-2 h-48">
        {data.map((day) => {
          const total = day.approved + day.rejected + day.requestChanges;
          const height =
            maxActivityValue > 0
              ? Math.max(8, (total / maxActivityValue) * 160)
              : 0;
          return (
            <div key={day.date} className="flex flex-col items-center flex-1">
              <div
                className="w-6 bg-blue-400 border rounded-t"
                style={{ height }}
              />
              <span className="text-xs mt-1">{day.date.slice(5)}</span>
            </div>
          );
        })}
      </div>
      <div className="text-xs text-gray-600 mt-2">
        Высота столбика показывает количество решений за день
      </div>
    </div>
  );
};
