interface Props {
  value: number;
}

export function StudentProgress({
  value,
}: Props) {
  return (
    <div className="w-32">

      <div className="mb-1 flex justify-between text-xs">

        <span className="text-slate-500">
          Progress
        </span>

        <span className="font-medium">
          {value}%
        </span>

      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200">

        <div
          className="h-full rounded-full bg-[#7d1c27] transition-all"
          style={{
            width: `${value}%`,
          }}
        />

      </div>

    </div>
  );
}