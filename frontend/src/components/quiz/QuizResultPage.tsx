import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getStudentQuizResultRequest } from "@/api/quiz.api";
import { QuizResult } from "@/components/quiz/QuizResult";

export default function QuizResultPage() {
  const [searchParams] = useSearchParams();
  const attemptId = searchParams.get("attemptId");
  const resultQuery = useQuery({
    queryKey: ["student-quiz-result", attemptId],
    queryFn: () => getStudentQuizResultRequest(attemptId as string),
    enabled: Boolean(attemptId),
  });

  if (!attemptId) {
    return <div className="py-12 text-center text-slate-500">Hasil kuis tidak ditemukan.</div>;
  }

  if (resultQuery.isLoading) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (resultQuery.error || !resultQuery.data) {
    return <div className="py-12 text-center text-slate-500">Hasil kuis tidak dapat dimuat.</div>;
  }

  return (
    <QuizResult result={resultQuery.data} />
  );
}