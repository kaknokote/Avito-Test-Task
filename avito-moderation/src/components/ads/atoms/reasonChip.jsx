export const ReasonChip = ({ label, active, onClick, disabled }) => (
  <button
    type="button"
    className={`px-2 py-1 border-2 rounded text-xs ${
      active ? "bg-amber-200" : "bg-white"
    }`}
    onClick={onClick}
    disabled={disabled}
  >
    {label}
  </button>
);
