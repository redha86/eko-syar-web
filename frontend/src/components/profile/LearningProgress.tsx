import { BookOpen } from "lucide-react";

interface Props {
  progress: number;
  completedQuizzes: number;
  totalQuizzes: number;
}

export function LearningProgress({ progress, completedQuizzes, totalQuizzes }: Props) {

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <BookOpen className="text-[#7d1c27]" />

        <h2 className="text-2xl font-bold">
          Progress Belajar
        </h2>
      </div>

      <div className="h-4 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-[#7d1c27] transition-all"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      <div className="mt-4 flex justify-between">
        <span className="text-slate-500">
          {completedQuizzes} dari {totalQuizzes} kuis
        </span>

        <span className="font-bold text-[#7d1c27]">
          {progress}%
        </span>
      </div>
    </div>
  );
}