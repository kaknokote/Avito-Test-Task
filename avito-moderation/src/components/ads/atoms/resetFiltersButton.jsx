export const ResetFiltersButton = ({ onResetFilters }) => (
  <button
    className="font-bold bg-gray-100 border-2 rounded-[10px] w-[180px] h-[35px] cursor-pointer"
    onClick={onResetFilters}
  >
    Сбросить фильтры
  </button>
);
