import { StatCard } from "../atoms/statCard";

export const SummaryStats = ({ summary }) => (
  <div className="grid grid-cols-4 gap-4 mb-8">
    <StatCard
      title="Всего проверено"
      value={summary.totalReviewed}
      extra={`Сегодня: ${summary.totalReviewedToday}`}
    />
    <StatCard
      title="За неделю"
      value={summary.totalReviewedThisWeek}
      extra={`За месяц: ${summary.totalReviewedThisMonth}`}
    />
    <StatCard
      title="Одобрено"
      value={`${summary.approvedPercentage.toFixed(1)}%`}
      extra="Доля от всех решений"
    />
    <StatCard
      title="Отклонено"
      value={`${summary.rejectedPercentage.toFixed(1)}%`}
      extra={`На доработку: ${summary.requestChangesPercentage.toFixed(1)}%`}
    />
  </div>
);
