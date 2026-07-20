import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Props {
  onPrevious: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function QuizNavigation({ onPrevious, onNext, isFirst, isLast }: Props) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:justify-between">
      <button
        type="button"
        disabled={isFirst}
        onClick={onPrevious}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-600 bg-white px-5 py-3 font-medium text-[#7d1c27] transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400 disabled:hover:bg-white"
      >
        <ChevronLeft size={18} />

        Sebelumnya
      </button>

      <button
        type="button"
        disabled={isLast}
        onClick={onNext}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7d1c27] px-5 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Selanjutnya

        <ChevronRight size={18} />
      </button>
    </div>
  );
}