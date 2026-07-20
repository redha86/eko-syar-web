import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Props {
  current: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

export function PPTNavigation({
  current,
  total,
  onNext,
  onPrev,
}: Props) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5">
      <button
        disabled={current <= 1}
        onClick={onPrev}
        className="flex items-center gap-2 rounded-lg border px-4 py-2 text-slate-600 hover:bg-slate-50 disabled:text-slate-400 disabled:hover:bg-transparent"
      >
        <ChevronLeft size={18} />

        Sebelumnya
      </button>

      <span className="font-medium">
        {current} / {total}
      </span>

      <button
        disabled={current >= total}
        onClick={onNext}
        className="flex items-center gap-2 rounded-lg bg-[#7d1c27] px-4 py-2 text-white hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500"
      >
        Selanjutnya

        <ChevronRight size={18} />
      </button>
    </div>
  );
}