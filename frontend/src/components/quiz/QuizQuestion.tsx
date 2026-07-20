import type { StudentQuizQuestion } from "@/api/quiz.api";

interface Props {
  question: StudentQuizQuestion;
  selectedOptionId?: string;
  onSelect: (optionId: string) => void;
}

export function QuizQuestion({
  question,
  selectedOptionId,
  onSelect,
}: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6">
      <h2 className="mb-6 text-xl font-semibold">
        {question.question}
      </h2>

      <div className="space-y-4">
        {question.options.map((option) => (
          <label
            key={option.id}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
              selectedOptionId === option.id
                ? "border-blue-600 bg-blue-50"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <input
              type="radio"
              checked={
                selectedOptionId === option.id
              }
              onChange={() => onSelect(option.id)}
            />

            <span><span className="font-semibold">{option.optionLabel}.</span> {option.optionText}</span>
          </label>
        ))}
      </div>
    </div>
  );
}