export const ModerationHistory = ({ history }) => (
  <div className="border-2 rounded p-3 bg-white max-h-64 overflow-auto">
    <h2 className="text-lg font-semibold mb-2">История модерации</h2>
    {history?.length ? (
      <ul className="text-sm flex flex-col gap-2">
        {history.map((entry) => (
          <li key={entry.id} className="border-2 rounded p-2 bg-gray-50">
            <div>
              <b>Модератор:</b> {entry.moderatorName}
            </div>
            <div>
              <b>Действие:</b> {entry.action}
            </div>
            <div>
              <b>Когда:</b> {new Date(entry.timestamp).toLocaleString()}
            </div>
            {entry.reason && (
              <div>
                <b>Причина:</b> {entry.reason}
              </div>
            )}
            {entry.comment && (
              <div>
                <b>Комментарий:</b> {entry.comment}
              </div>
            )}
          </li>
        ))}
      </ul>
    ) : (
      <div className="text-sm text-gray-600">История модерации отсутствует</div>
    )}
  </div>
);
