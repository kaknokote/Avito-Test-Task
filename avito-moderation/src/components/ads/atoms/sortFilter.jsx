import React from "react";

export const SortFilter = ({ sortBy, sortOrder, onSortChange }) => {
  const currentSortKey = `${sortBy}_${sortOrder}`;

  const handleSortRadioChange = (e) => {
    const [sb, so] = e.target.value.split("_");
    onSortChange(sb, so);
  };

  return (
    <div className="flex flex-col gap-2">
      <b>Сортировка:</b>
      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="sort"
            value="createdAt_desc"
            checked={currentSortKey === "createdAt_desc"}
            onChange={handleSortRadioChange}
          />
          <span>Дата: новые сначала</span>
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="sort"
            value="createdAt_asc"
            checked={currentSortKey === "createdAt_asc"}
            onChange={handleSortRadioChange}
          />
          <span>Дата: старые сначала</span>
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="sort"
            value="price_asc"
            checked={currentSortKey === "price_asc"}
            onChange={handleSortRadioChange}
          />
          <span>Цена: по возрастанию</span>
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="sort"
            value="price_desc"
            checked={currentSortKey === "price_desc"}
            onChange={handleSortRadioChange}
          />
          <span>Цена: по убыванию</span>
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="sort"
            value="priority_desc"
            checked={currentSortKey === "priority_desc"}
            onChange={handleSortRadioChange}
          />
          <span>Приоритет: срочные выше</span>
        </label>
      </div>
    </div>
  );
};
