import { BookOpen } from "lucide-react";

interface Module {
  id: number;
  title: string;
  status: string;
}

interface Props {
  modules: Module[];
}

export function LatestModuleCard({
  modules,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="mb-5 text-lg font-semibold">
        Materi Terbaru
      </h3>

      <div className="space-y-4">
        {modules.map((module) => (
          <div
            key={module.id}
            className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-3 text-[#7d1c27]">
                <BookOpen size={20} />
              </div>

              <div>
                <p className="font-medium">
                  {module.title}
                </p>

                <span
                  className={`mt-1 inline-block rounded-full px-3 py-1 text-xs ${
                    module.status === "Baru"
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {module.status}
                </span>
              </div>
            </div>

            <button className="rounded-lg bg-[#7d1c27] px-4 py-2 text-sm text-white transition hover:bg-[#4D141C]">
              Buka
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}