interface Props {
  progress: number;
}

export function ActivityProgress({
  progress,
}: Props) {
  return (
    <div className="mt-4">
      <div className="mb-2 flex justify-between text-sm">
        <span>Progress</span>

        <span>{progress}%</span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-[#7d1c27] transition-all"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}