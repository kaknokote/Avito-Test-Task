export const ActionButton = ({
  label,
  onClick,
  disabled,
  color = "gray",
  fullWidth = false,
}) => {
  const colorClass =
    color === "green"
      ? "bg-green-100"
      : color === "red"
      ? "bg-red-100"
      : color === "yellow"
      ? "bg-yellow-100"
      : "bg-gray-100";

  const widthClass = fullWidth ? "w-[200px]" : "w-[120px]";

  return (
    <button
      className={`font-bold ${colorClass} border-2 rounded-[10px] ${widthClass} h-[35px] cursor-pointer disabled:opacity-50 disabled:cursor-default`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
};
