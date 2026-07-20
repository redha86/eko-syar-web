import { CheckCircle2 } from "lucide-react";

interface Props {
  objectives: string[];
}

export function LearningObjective({
  objectives,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="mb-5 text-xl font-semibold">
        Yang Akan Dipelajari
      </h2>

      <div className="space-y-4">
        {objectives.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3"
          >
            <CheckCircle2
              className="text-green-600"
              size={20}
            />

            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}