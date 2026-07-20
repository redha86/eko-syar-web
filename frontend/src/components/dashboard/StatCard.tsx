import type { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
  iconColor: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  color,
  iconColor,
}: Props) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      <div
        className={`
          ${color}
          ${iconColor}
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-xl
        `}
      >
        <Icon size={28} />
      </div>

      <h3 className="mt-5 text-3xl font-bold text-slate-800">
        {value}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {title}
      </p>
    </div>
  );
}