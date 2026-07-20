import type { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
}

export function StatisticCard({
  title,
  value,
  icon: Icon,
  color,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div
        className={`mb-5 inline-flex rounded-xl p-3 ${color}`}
      >
        <Icon size={24} />
      </div>

      <h2 className="text-3xl font-bold text-slate-800">
        {value}
      </h2>

      <p className="mt-2 text-slate-500">
        {title}
      </p>
    </div>
  );
}