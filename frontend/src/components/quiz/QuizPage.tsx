import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ClipboardList, History } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  getStudentQuizByIdRequest,
  getStudentQuizHistoryRequest,
  getStudentQuizzesRequest,
  startStudentQuizRequest,
  submitStudentQuizRequest,
} from "@/api/quiz.api";
import { QuizHeader } from "@/components/quiz/QuizHeader";
import { QuizNavigation } from "@/components/quiz/QuizNavigation";
import { QuizProgress } from "@/components/quiz/QuizProgress";
import { QuizQuestion } from "@/components/quiz/QuizQuestion";
import { Button } from "@/components/ui/Button";

export default function QuizPage() {
  const { id: moduleId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedQuizId, setSelectedQuizId] = useState<string>();
  const [attemptId, setAttemptId] = useState<string>();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const quizzesQuery = useQuery({
    queryKey: ["student-quizzes", moduleId],
    queryFn: () => getStudentQuizzesRequest({ moduleId: moduleId as string, status: "PUBLISHED", limit: 100 }),
    enabled: Boolean(moduleId),
  });
  const historyQuery = useQuery({ queryKey: ["student-quiz-history"], queryFn: getStudentQuizHistoryRequest });
  const quizDetailQuery = useQuery({
    queryKey: ["student-quiz", selectedQuizId],
    queryFn: () => getStudentQuizByIdRequest(selectedQuizId as string),
    enabled: Boolean(selectedQuizId),
  });
  const startMutation = useMutation({
    mutationFn: startStudentQuizRequest,
    onSuccess: (attempt) => {
      setAttemptId(attempt.id);
      setCurrentQuestionIndex(0);
      setAnswers({});
      void queryClient.invalidateQueries({ queryKey: ["student-quiz-history"] });
    },
  });
  const submitMutation = useMutation({
    mutationFn: submitStudentQuizRequest,
    onSuccess: (attempt) => {
      void queryClient.invalidateQueries({ queryKey: ["student-quiz-history"] });
      void queryClient.invalidateQueries({ queryKey: ["student-modules"] });
      void queryClient.invalidateQueries({ queryKey: ["student-dashboard"] });
      void queryClient.invalidateQueries({ queryKey: ["student-leaderboard-modules"] });
      void queryClient.invalidateQueries({ queryKey: ["student-leaderboard-certificates"] });
      navigate(`/modules/${moduleId}/result?attemptId=${attempt.id}`);
    },
  });

  if (quizzesQuery.isLoading || historyQuery.isLoading) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (quizzesQuery.error || historyQuery.error || !moduleId) {
    return <div className="py-12 text-center text-slate-500">Daftar kuis tidak dapat dimuat.</div>;
  }

  const selectedQuiz = quizDetailQuery.data;
  const quizzes = quizzesQuery.data?.items ?? [];
  const history = (historyQuery.data ?? []).filter((attempt) => attempt.quiz.moduleId === moduleId);

  if (!selectedQuizId) {
    return (
      <div className="space-y-8">
        <Link to={`/modules/${moduleId}`} className="inline-flex items-center gap-2 text-[#7d1c27] hover:underline"><ArrowLeft size={18} />Kembali ke Modul</Link>
        <section>
          <h1 className="text-3xl font-bold">Kuis Modul</h1>
          <p className="mt-2 text-slate-500">Pilih kuis yang tersedia untuk modul ini.</p>
          <div className="mt-6 space-y-4">
            {quizzes.length === 0 ? <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-500">Belum ada kuis yang dipublikasikan untuk modul ini.</div> : quizzes.map((quiz) => (
              <div key={quiz.id} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                <div><h2 className="text-lg font-semibold">{quiz.title}</h2><p className="mt-1 text-sm text-slate-500">{quiz.questions.length} soal, durasi {quiz.duration} menit, nilai lulus {quiz.passingScore}</p></div>
                <Button onClick={() => setSelectedQuizId(quiz.id)}>Lihat Kuis</Button>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2"><History size={20} className="text-[#7d1c27]" /><h2 className="text-lg font-semibold">Riwayat Kuis</h2></div>
          <div className="mt-4 space-y-3">
            {history.length === 0 ? <p className="text-sm text-slate-500">Belum ada riwayat pengerjaan kuis.</p> : history.map((attempt) => {
              const content = <><span className="font-medium">{attempt.quiz.title}</span><span className={attempt.passed ? "text-sm font-medium text-green-700" : "text-sm font-medium text-red-700"}>{attempt.finishedAt ? `${attempt.score ?? 0} - ${attempt.passed ? "Lulus" : "Belum lulus"}` : "Belum selesai"}</span></>;
              return attempt.finishedAt ? <Link key={attempt.id} to={`/modules/${moduleId}/result?attemptId=${attempt.id}`} className="flex items-center justify-between rounded-lg border border-slate-100 p-3 transition hover:bg-slate-50">{content}</Link> : <div key={attempt.id} className="flex items-center justify-between rounded-lg border border-slate-100 p-3">{content}</div>;
            })}
          </div>
        </section>
      </div>
    );
  }

  if (quizDetailQuery.error) {
    return <div className="py-12 text-center text-slate-500">Detail kuis tidak dapat dimuat.</div>;
  }

  if (quizDetailQuery.isLoading || !selectedQuiz) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (!attemptId) {
    return (
      <div className="space-y-8">
        <button type="button" onClick={() => setSelectedQuizId(undefined)} className="inline-flex items-center gap-2 text-[#7d1c27] hover:underline"><ArrowLeft size={18} />Kembali ke daftar kuis</button>
        <div className="rounded-2xl border border-slate-200 bg-white p-8"><ClipboardList size={32} className="text-[#7d1c27]" /><h1 className="mt-4 text-3xl font-bold">{selectedQuiz.title}</h1><p className="mt-3 text-slate-600">{selectedQuiz.description || "Tidak ada deskripsi kuis."}</p><div className="mt-6 grid gap-3 text-sm text-slate-500 sm:grid-cols-3"><span>{selectedQuiz.questions.length} soal</span><span>{selectedQuiz.duration} menit</span><span>Nilai lulus {selectedQuiz.passingScore}</span></div><Button className="mt-8" disabled={startMutation.isPending || selectedQuiz.questions.length === 0} onClick={() => startMutation.mutate(selectedQuiz.id)}>{startMutation.isPending ? "Memulai..." : "Mulai Kuis"}</Button>{startMutation.error && <p className="mt-3 text-sm text-red-600">{startMutation.error instanceof Error ? startMutation.error.message : "Kuis tidak dapat dimulai."}</p>}</div>
      </div>
    );
  }

  const currentQuestion = selectedQuiz.questions[currentQuestionIndex];
  const handleSubmit = () => submitMutation.mutate({
    attemptId,
    answers: selectedQuiz.questions.map((question) => ({ questionId: question.id, ...(answers[question.id] ? { selectedOptionId: answers[question.id] } : {}) })),
  });

  return (
    <div className="space-y-8">
      <QuizHeader title={selectedQuiz.title} moduleId={moduleId} />
      <QuizProgress current={currentQuestionIndex + 1} total={selectedQuiz.questions.length} />
      <QuizQuestion question={currentQuestion} selectedOptionId={answers[currentQuestion.id]} onSelect={(optionId) => setAnswers((current) => ({ ...current, [currentQuestion.id]: optionId }))} />
      <QuizNavigation isFirst={currentQuestionIndex === 0} isLast={currentQuestionIndex === selectedQuiz.questions.length - 1} onPrevious={() => setCurrentQuestionIndex((index) => Math.max(0, index - 1))} onNext={() => setCurrentQuestionIndex((index) => Math.min(selectedQuiz.questions.length - 1, index + 1))} />
      <Button className="w-full bg-green-600 hover:bg-green-700" disabled={submitMutation.isPending} onClick={handleSubmit}>{submitMutation.isPending ? "Mengirim jawaban..." : "Selesaikan Kuis"}</Button>
      {submitMutation.error && <p className="text-center text-sm text-red-600">{submitMutation.error instanceof Error ? submitMutation.error.message : "Jawaban tidak dapat dikirim."}</p>}
    </div>
  );
}