import { useQuery } from "react-query";
import { SummaryStats } from "../molecules/summaryStats";
import { ActivityChart } from "../molecules/activityChart";
import { DecisionsPieChart } from "../molecules/decisionsPieChart";
import { CategoriesChart } from "../molecules/categoriesChart";
import { Link } from "react-router-dom";
import { Loader } from "../../common/loader";
import { ErrorPage } from "../../common/errorPage";

const fetchSummary = async () => {
  const res = await fetch("http://localhost:3001/api/v1/stats/summary");
  if (!res.ok) throw new Error("Ошибка загрузки общей статистики");
  return res.json();
};

const fetchActivityChart = async () => {
  const res = await fetch("http://localhost:3001/api/v1/stats/chart/activity");
  if (!res.ok) throw new Error("Ошибка загрузки графика активности");
  return res.json();
};

const fetchDecisionsChart = async () => {
  const res = await fetch("http://localhost:3001/api/v1/stats/chart/decisions");
  if (!res.ok) throw new Error("Ошибка загрузки графика решений");
  return res.json();
};

const fetchCategoriesChart = async () => {
  const res = await fetch(
    "http://localhost:3001/api/v1/stats/chart/categories"
  );
  if (!res.ok) throw new Error("Ошибка загрузки графика категорий");
  return res.json();
};

export const StatsView = () => {
  const {
    data: summary,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
  } = useQuery(["stats-summary"], fetchSummary);

  const {
    data: activity,
    isLoading: isActivityLoading,
    isError: isActivityError,
  } = useQuery(["stats-activity"], fetchActivityChart);

  const {
    data: decisions,
    isLoading: isDecisionsLoading,
    isError: isDecisionsError,
  } = useQuery(["stats-decisions"], fetchDecisionsChart);

  const {
    data: categories,
    isLoading: isCategoriesLoading,
    isError: isCategoriesError,
  } = useQuery(["stats-categories"], fetchCategoriesChart);

  const isLoading =
    isSummaryLoading ||
    isActivityLoading ||
    isDecisionsLoading ||
    isCategoriesLoading;
  const isError =
    isSummaryError || isActivityError || isDecisionsError || isCategoriesError;

  if (isLoading) return <Loader />;
  if (isError || !summary)
    return <ErrorPage message="Не удалось загрузить статистику модератора" />;

  return (
    <div className="w-[1200px] mx-auto mt-4">
      <h1 className="text-3xl font-bold text-center mb-6">
        Статистика модератора
      </h1>
      <Link to="/list">
        <button className="ml-4 mb-4 font-bold bg-gray-100 border-2 rounded-[10px] w-[150px] h-[35px] cursor-pointer">
          К списку
        </button>
      </Link>

      <SummaryStats summary={summary} />

      <div className="grid grid-cols-3 gap-6 mb-8">
        <ActivityChart data={activity} />
        <DecisionsPieChart
          decisions={decisions}
          totalReviewed={summary.totalReviewed}
        />
      </div>

      <CategoriesChart categories={categories} />

      <div className="text-sm text-gray-700 mb-4">
        Среднее время проверки одного объявления:{" "}
        <b>{summary.averageReviewTime} сек.</b>
      </div>
    </div>
  );
};
