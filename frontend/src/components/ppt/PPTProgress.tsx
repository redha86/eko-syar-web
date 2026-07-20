interface Props {
  current: number;
  total: number;
}

export function PPTProgress({
  current,
  total,
}: Props) {
  const percentage = (current / total) * 100;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex justify-between">
        <span className="font-medium">
          Progress Membaca
        </span>

        <span className="text-[#7d1c27] font-semibold">
          {current}/{total}
        </span>
      </div>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-[#7d1c27] transition-all"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}