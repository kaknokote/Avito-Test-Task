export const LegendItem = ({ colorClass, label, value }) => (
  <li className="flex items-center gap-2 text-sm">
    <span className={`inline-block w-3 h-3 rounded ${colorClass}`} />
    <span>
      {label}: {value}
    </span>
  </li>
);
