export const CategoryFilter = ({
  categories,
  selectedCategories,
  onCategoriesChange,
}) => {
  const toggleCategory = (id) => {
    if (selectedCategories.includes(id)) {
      onCategoriesChange(selectedCategories.filter((cid) => cid !== id));
    } else {
      onCategoriesChange([...selectedCategories, id]);
    }
  };

  const allCategoriesSelected =
    categories.length > 0 && selectedCategories.length === categories.length;

  const handleToggleAllCategories = () => {
    if (allCategoriesSelected) {
      onCategoriesChange([]);
    } else {
      onCategoriesChange(categories.map((c) => c.id));
    }
  };

  return (
    <div className="max-w-[500px] max-h-[150px] overflow-auto bg-amber-100 flex flex-col gap-2">
      <b>Категории:</b>
      <label className="flex items-center gap-1 font-medium">
        <input
          type="checkbox"
          checked={allCategoriesSelected}
          onChange={handleToggleAllCategories}
        />
        <span>Выбрать все категории</span>
      </label>

      <div className="flex flex-wrap gap-3 mt-1">
        {categories.map((category) => (
          <label key={category.id} className="flex items-center gap-1">
            <input
              type="checkbox"
              checked={selectedCategories.includes(category.id)}
              onChange={() => toggleCategory(category.id)}
            />
            <span>{category.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
