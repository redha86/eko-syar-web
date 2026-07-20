import { ClipboardList } from "lucide-react";

interface Quiz {
  id: number;
  title: string;
  deadline: string;
}

interface Props {
  quizzes: Quiz[];
}

export function UpcomingQuizCard({
  quizzes,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-5 text-lg font-semibold">
        Quiz Mendatang
      </h3>

      <div className="space-y-4">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-100 p-3 text-orange-600">
                <ClipboardList size={20} />
              </div>

              <div>
                <p className="font-medium">
                  {quiz.title}
                </p>

                <p className="text-sm text-slate-500">
                  Deadline : {quiz.deadline}
                </p>
              </div>
            </div>

            <button className="rounded-lg bg-orange-500 px-4 py-2 text-sm text-white transition hover:bg-orange-600">
              Mulai
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}