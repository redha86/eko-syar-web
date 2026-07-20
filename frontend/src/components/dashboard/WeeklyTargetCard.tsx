import { CheckCircle2, Circle } from "lucide-react";

interface Target {
  id: number;
  title: string;
  completed: boolean;
}

interface WeeklyTargetCardProps {
  targets: Target[];
}

export function WeeklyTargetCard({
  targets,
}: WeeklyTargetCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">
        Target Minggu Ini
      </h3>

      <div className="mt-5 space-y-4">
        {targets.map((target) => (
          <div
            key={target.id}
            className="flex items-center gap-3"
          >
            {target.completed ? (
              <CheckCircle2
                className="text-green-500"
                size={22}
              />
            ) : (
              <Circle
                className="text-slate-400"
                size={22}
              />
            )}

            <span
              className={
                target.completed
                  ? "text-slate-700"
                  : "text-slate-500"
              }
            >
              {target.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}