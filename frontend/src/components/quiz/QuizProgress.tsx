interface Props {
  current: number;
  total: number;
}

export function QuizProgress({
  current,
  total,
}: Props) {
  const percentage =
    (current / total) * 100;

  return (
    <div className="rounded-2xl border bg-white p-5">
      <div className="flex justify-between">
        <span>
          Soal {current} dari {total}
        </span>

        <span className="font-semibold text-[#7d1c27]">
          {Math.round(percentage)}%
        </span>
      </div>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-[#7d1c27] transition-all duration-300"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}