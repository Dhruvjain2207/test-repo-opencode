import type { DashboardStats as Stats } from "../types/task";

interface DashboardStatsProps {
  stats: Stats;
}

const cardClass = "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm transition-colors";
const labelClass = "text-sm font-medium text-gray-500 dark:text-gray-400";
const valueClass = "mt-1 text-2xl font-bold text-gray-900 dark:text-white";

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className={cardClass}>
        <p className={labelClass}>Total Tasks</p>
        <p className={valueClass}>{stats.total}</p>
      </div>
      <div className={cardClass}>
        <p className={labelClass}>Completed</p>
        <p className={valueClass}>{stats.completed}</p>
      </div>
      <div className={cardClass}>
        <p className={labelClass}>In Progress</p>
        <p className={valueClass}>{stats.inProgress}</p>
      </div>
      <div className={cardClass}>
        <p className={labelClass}>Overdue</p>
        <p className={`${valueClass} ${stats.overdue > 0 ? "text-red-600 dark:text-red-400" : ""}`}>{stats.overdue}</p>
      </div>
    </div>
  );
}