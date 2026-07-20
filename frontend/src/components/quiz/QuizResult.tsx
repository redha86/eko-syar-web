import { Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import type { StudentQuizResult } from "@/api/quiz.api";

interface Props {
  result: StudentQuizResult;
}

export function QuizResult({
  result,
}: Props) {
  const correct = result.answers.filter((answer) => answer.isCorrect).length;
  const wrong = result.answers.length - correct;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
          <Trophy size={48} />
        </div>

        <h1 className="mt-6 text-3xl font-bold">{result.passed ? "Kuis Lulus" : "Kuis Selesai"}</h1>

        <p className="mt-2 text-slate-500">{result.quiz.title} - {result.passed ? "Selamat, kamu memenuhi nilai kelulusan." : `Nilai kelulusan adalah ${result.quiz.passingScore}.`}</p>

        <div className="mt-8">
          <p className="text-sm text-slate-500">Nilai</p>

          <h2 className="text-6xl font-bold text-[#7d1c27]">{result.score ?? 0}</h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-green-100 p-4">
            <p className="text-sm text-green-700">Jawaban Benar</p>

            <h3 className="text-2xl font-bold text-green-700">{correct}</h3>
          </div>

          <div className="rounded-xl bg-red-100 p-4">
            <p className="text-sm text-red-700">Jawaban Salah</p>

            <h3 className="text-2xl font-bold text-red-700">{wrong}</h3>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row">
          <Link to={`/modules/${result.quiz.moduleId}`} className="flex-1 rounded-xl border border-blue-600 py-3 text-center font-semibold text-[#7d1c27] transition hover:bg-blue-50">Kembali ke Modul</Link>

          <Link to="/dashboard" className="flex-1 rounded-xl bg-[#7d1c27] py-3 text-center font-semibold text-white transition hover:bg-blue-700">Dashboard</Link>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-semibold">Tinjau Jawaban</h2>
        <div className="mt-6 space-y-6">
          {result.answers.map((answer, index) => {
            const selectedOption = answer.question.options.find((option) => option.id === answer.selectedOptionId);
            const correctOption = answer.question.options.find((option) => option.isCorrect);
            return (
              <div key={answer.id} className="border-b border-slate-100 pb-6 last:border-0 last:pb-0">
                <p className="font-semibold">{index + 1}. {answer.question.question}</p>
                <p className={answer.isCorrect ? "mt-3 text-sm text-green-700" : "mt-3 text-sm text-red-700"}>Jawaban kamu: {selectedOption ? `${selectedOption.optionLabel}. ${selectedOption.optionText}` : "Tidak dijawab"}</p>
                {!answer.isCorrect && correctOption && <p className="mt-2 text-sm text-green-700">Jawaban benar: {correctOption.optionLabel}. {correctOption.optionText}</p>}
                {answer.question.explanation && <p className="mt-3 text-sm text-slate-500">{answer.question.explanation}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}