import { Link } from "react-router-dom";
interface ModuleActionProps {
  moduleId: string;
}
export function ModuleAction({
  moduleId,
}: ModuleActionProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <Link
        to={`/modules/${moduleId}/learn`}
        className="flex-1 rounded-xl bg-[#7d1c27] py-3 text-center font-semibold text-white transition hover:bg-blue-700"
      >
        Mulai Belajar
      </Link>

      <Link
        to={`/modules/${moduleId}/quiz`}
        className="flex-1 rounded-xl border border-blue-600 py-3 text-center font-semibold text-[#7d1c27] transition hover:bg-blue-50"
      >
        Kerjakan Quiz
      </Link>
    </div>
  );
}