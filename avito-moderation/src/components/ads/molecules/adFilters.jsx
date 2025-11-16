import { StatusFilter } from "../atoms/statusFilter";
import { CategoryFilter } from "../atoms/categoryFilter";
import { PriceFilter } from "../atoms/priceFilter";
import { SearchFilter } from "../atoms/searchFilter";
import { SortFilter } from "../atoms/sortFilter";
import { ResetFiltersButton } from "../atoms/resetFiltersButton";

export const AdFilters = ({
  statuses,
  onStatusesChange,
  categories,
  selectedCategories,
  onCategoriesChange,
  minPrice,
  maxPrice,
  priceMaxLimit,
  onPriceChange,
  search,
  onSearchChange,
  onResetFilters,
  sortBy,
  sortOrder,
  onSortChange,
}) => {
  return (
    <div className="mb-4 border-2 rounded-[10px] p-3 mt-4 bg-amber-100 flex flex-col gap-4">
      <div className="flex gap-6 items-start justify-between">
        <StatusFilter statuses={statuses} onStatusesChange={onStatusesChange} />
        <SearchFilter search={search} onSearchChange={onSearchChange} />
        <div className="flex items-start">
          <ResetFiltersButton onResetFilters={onResetFilters} />
        </div>
      </div>

      <SortFilter
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortChange={onSortChange}
      />

      <div className="flex gap-8 items-start">
        <CategoryFilter
          categories={categories}
          selectedCategories={selectedCategories}
          onCategoriesChange={onCategoriesChange}
        />
      </div>

      <PriceFilter
        minPrice={minPrice}
        maxPrice={maxPrice}
        priceMaxLimit={priceMaxLimit}
        onPriceChange={onPriceChange}
      />
    </div>
  );
};
