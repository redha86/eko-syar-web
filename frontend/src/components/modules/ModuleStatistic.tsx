import {
  BookOpen,
  Clock3,
  ClipboardList,
} from "lucide-react";

interface Props {
  materialCount: number;
  duration: string;
  totalQuiz: number;
}

export function ModuleStatistic({
  materialCount,
  duration,
  totalQuiz,
}: Props) {
  const items = [
    {
      icon: BookOpen,
      label: `${materialCount} Materi`,
      color: "bg-blue-100 text-[#7d1c27]",
    },
    {
      icon: Clock3,
      label: duration,
      color: "bg-green-100 text-green-600",
    },
    {
      icon: ClipboardList,
      label: `${totalQuiz} Quiz`,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div
              className={`mb-4 inline-flex rounded-lg p-3 ${item.color}`}
            >
              <Icon size={22} />
            </div>

            <p className="font-semibold">
              {item.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}