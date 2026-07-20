import { ArrowRight, BookOpen } from "lucide-react";
import { ModuleBadge } from "./ModuleBadge";
import { Link } from "react-router-dom";

export interface StudentModuleCardItem {
  id: string;
  meeting: string;
  title: string;
  duration: string;
  status: "Selesai" | "Dipelajari" | "Belum Dimulai";
}

interface Props {
  module: StudentModuleCardItem;
}

export function ModuleCard({
  module,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div className="rounded-xl bg-blue-100 p-3 text-[#7d1c27]">
            <BookOpen size={24} />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              {module.meeting}
            </p>

            <h3 className="mt-1 text-lg font-semibold">
              {module.title}
            </h3>
          </div>
        </div>

        <ModuleBadge
          status={module.status}
        />
      </div>

      <div className="mt-6 flex gap-6 text-sm text-slate-500">
        <span>{module.duration}</span>
      </div>

      <Link
    to={`/modules/${module.id}`}
    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#7d1c27] py-3 font-medium text-white transition hover:bg-[#4D141C]"
>
    Buka Materi

    <ArrowRight size={18}/>
</Link>
    </div>
  );
}