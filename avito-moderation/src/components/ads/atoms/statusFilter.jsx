const STATUS_OPTIONS = [
  { value: "approved", label: "Одобрено" },
  { value: "pending", label: "На модерации" },
  { value: "rejected", label: "Отклонено" },
];

export const StatusFilter = ({ statuses, onStatusesChange }) => {
  const toggleStatus = (value) => {
    if (statuses.includes(value)) {
      onStatusesChange(statuses.filter((s) => s !== value));
    } else {
      onStatusesChange([...statuses, value]);
    }
  };

  const allStatusesSelected =
    STATUS_OPTIONS.length > 0 && statuses.length === STATUS_OPTIONS.length;

  const handleToggleAllStatuses = () => {
    if (allStatusesSelected) {
      onStatusesChange([]);
    } else {
      onStatusesChange(STATUS_OPTIONS.map((s) => s.value));
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <b>Статусы:</b>
      <label className="flex items-center gap-1 font-medium">
        <input
          type="checkbox"
          checked={allStatusesSelected}
          onChange={handleToggleAllStatuses}
        />
        <span>Все статусы</span>
      </label>
      <div className="flex flex-col gap-1 mt-1">
        {STATUS_OPTIONS.map((s) => (
          <label key={s.value} className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={statuses.includes(s.value)}
              onChange={() => toggleStatus(s.value)}
            />
            <span>{s.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
