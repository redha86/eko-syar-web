import type { LucideIcon } from "lucide-react";

interface StatisticCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

export function StatisticCard({
  title,
  value,
  icon: Icon,
  color,
}: StatisticCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}
      >
        <Icon className="text-white" size={22} />
      </div>

      <h2 className="text-3xl font-bold">
        {value}
      </h2>

      <p className="mt-2 text-slate-500">
        {title}
      </p>
    </div>
  );
}