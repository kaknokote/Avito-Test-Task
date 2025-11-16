import { useState, useEffect } from "react";
import { useQuery } from "react-query";
import { Pagination } from "@mui/material";
import { AdFilters } from "../molecules/adFilters";
import { AdCard } from "../molecules/adCard";
import { Link } from "react-router-dom";
import { Loader } from "../../common/loader";
import { ErrorPage } from "../../common/errorPage";

const fetchAds = async ({ queryKey }) => {
  const [
    _key,
    {
      page,
      statuses,
      selectedCategoryIds,
      minPrice,
      maxPrice,
      search,
      sortBy,
      sortOrder,
    },
  ] = queryKey;

  const params = new URLSearchParams({ page, limit: 10 });

  if (statuses.length > 0) {
    statuses.forEach((s) => params.append("status", s));
  }
  if (selectedCategoryIds.length > 0)
    params.append("categoryId", selectedCategoryIds.join(","));
  if (minPrice !== null && minPrice !== undefined && minPrice !== "")
    params.append("minPrice", String(minPrice));
  if (maxPrice !== null && maxPrice !== undefined && maxPrice !== "")
    params.append("maxPrice", String(maxPrice));
  if (search && search.trim()) params.append("search", search.trim());
  if (sortBy) params.append("sortBy", sortBy);
  if (sortOrder) params.append("sortOrder", sortOrder);

  const res = await fetch(
    `http://localhost:3001/api/v1/ads?${params.toString()}`
  );
  if (!res.ok) throw new Error("Ошибка загрузки объявлений");
  return res.json();
};

const fetchCategories = async () => {
  const params = new URLSearchParams({ page: 1, limit: 1000 });
  const res = await fetch(
    `http://localhost:3001/api/v1/ads?${params.toString()}`
  );
  if (!res.ok) throw new Error("Ошибка загрузки категорий");
  const data = await res.json();

  const map = new Map();
  let maxPrice = 0;

  data.ads.forEach((ad) => {
    if (!map.has(ad.categoryId)) {
      map.set(ad.categoryId, ad.category);
    }
    if (ad.price > maxPrice) maxPrice = ad.price;
  });

  const categories = Array.from(map, ([id, name]) => ({ id, name }));
  return { categories, maxPrice };
};

export const ListView = () => {
  const [page, setPage] = useState(1);
  const [statuses, setStatuses] = useState([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const {
    data: adsData,
    isLoading: isAdsLoading,
    isError: isAdsError,
  } = useQuery(
    [
      "ads",
      {
        page,
        statuses,
        selectedCategoryIds,
        minPrice,
        maxPrice,
        search,
        sortBy,
        sortOrder,
      },
    ],
    fetchAds,
    { keepPreviousData: true }
  );

  const {
    data: categoriesMeta,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useQuery(["categories"], fetchCategories);

  const categories = categoriesMeta?.categories ?? [];
  const priceMaxLimit = categoriesMeta?.maxPrice ?? 0;

  useEffect(() => {
    if (priceMaxLimit && maxPrice === 0) {
      setMaxPrice(priceMaxLimit);
    }
  }, [priceMaxLimit, maxPrice]);

  if (isAdsLoading || isCategoriesLoading) return <Loader />;
  if (isAdsError || isCategoriesError)
    return <ErrorPage message="Не удалось загрузить список объявлений" />;

  const handlePriceChange = (newMin, newMax) => {
    setMinPrice(newMin);
    setMaxPrice(newMax);
    setPage(1);
  };

  const handleResetFilters = () => {
    setStatuses([]);
    setSelectedCategoryIds([]);
    setMinPrice(0);
    setMaxPrice(priceMaxLimit);
    setSearch("");
    setSortBy("createdAt");
    setSortOrder("desc");
    setPage(1);
  };

  const handleSortChange = (newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
    setPage(1);
  };

  const adsIds = adsData.ads.map((ad) => ad.id);

  return (
    <div className="w-[1200px] mx-auto mt-4">
      <div className="text-3xl font-bold text-center">Список объявлений</div>

      <Link to="/stats">
        <button className="ml-4 font-bold bg-blue-100 border-2 rounded-[10px] w-[150px] h-[35px] cursor-pointer">
          К статистике
        </button>
      </Link>

      <AdFilters
        statuses={statuses}
        onStatusesChange={setStatuses}
        categories={categories}
        selectedCategories={selectedCategoryIds}
        onCategoriesChange={setSelectedCategoryIds}
        minPrice={minPrice}
        maxPrice={maxPrice}
        priceMaxLimit={priceMaxLimit}
        onPriceChange={handlePriceChange}
        search={search}
        onSearchChange={setSearch}
        onResetFilters={handleResetFilters}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortChange={handleSortChange}
      />

      <div className="flex flex-wrap gap-4 mt-4">
        {adsData.ads.length ? (
          adsData.ads.map((ad) => (
            <AdCard key={ad.id} ad={ad} adsIds={adsIds} />
          ))
        ) : (
          <div className="w-full text-center text-gray-600">
            По выбранным фильтрам объявлений нет
          </div>
        )}
      </div>

      <div className="flex justify-center my-5">
        <Pagination
          count={adsData.pagination.totalPages || 1}
          page={page}
          onChange={(_, value) => setPage(value)}
          color="primary"
        />
      </div>

      <div className="text-sm text-gray-600 text-center mb-4">
        Всего: {adsData.pagination.totalItems} объявлений
      </div>
    </div>
  );
};
