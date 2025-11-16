import { ActionButton } from "../atoms/actionButton";
import { ReasonChip } from "../atoms/reasonChip";

export const ModeratorActions = ({
  quickReasons,
  reason,
  onReasonChange,
  comment,
  onCommentChange,
  formError,
  isBusy,
  onApprove,
  onReject,
  onRequestChanges,
}) => (
  <div className="border-2 rounded p-3 bg-white">
    <h2 className="text-lg font-semibold mb-2">Действия модератора</h2>

    <div className="flex flex-col gap-2 mb-3">
      <ActionButton
        color="green"
        label="Одобрить"
        onClick={onApprove}
        disabled={isBusy}
        fullWidth
      />
    </div>

    <div className="text-sm mb-2">
      <b>Причина решения (обязательно для отклонения и доработки):</b>
    </div>

    <div className="flex flex-wrap gap-2 mb-2">
      {quickReasons.map((r) => (
        <ReasonChip
          key={r}
          label={r}
          active={reason === r}
          onClick={() => onReasonChange(r)}
          disabled={isBusy}
        />
      ))}
    </div>

    <textarea
      className="w-full border-2 rounded p-2 text-sm mb-2"
      rows={3}
      placeholder="Дополнительный комментарий модератора..."
      value={comment}
      onChange={(e) => onCommentChange(e.target.value)}
      disabled={isBusy}
    />

    {formError && <div className="text-sm text-red-600 mb-2">{formError}</div>}

    <div className="flex flex-col gap-2">
      <ActionButton
        color="red"
        label="Отклонить"
        onClick={onReject}
        disabled={isBusy}
        fullWidth
      />
      <ActionButton
        color="yellow"
        label="Вернуть на доработку"
        onClick={onRequestChanges}
        disabled={isBusy}
        fullWidth
      />
    </div>
  </div>
);
