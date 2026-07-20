interface ProgressCardProps {
  percentage: number;
  completedQuizzes: number;
  totalQuizzes: number;
}

export function ProgressCard({
  percentage,
  completedQuizzes,
  totalQuizzes,
}: ProgressCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          Progress Belajar
        </h3>

        <span className="text-2xl font-bold text-[#7d1c27]">
          {percentage}%
        </span>
      </div>

      <div className="mt-6 h-3 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-[#7d1c27] transition-all duration-500"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      <p className="mt-5 text-sm text-slate-500">
        {completedQuizzes} dari {totalQuizzes} kuis telah diselesaikan.
      </p>
    </div>
  );
}