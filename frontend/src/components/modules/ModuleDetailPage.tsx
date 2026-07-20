import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Download } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { getStudentModuleByIdRequest } from "@/api/module.api";
import { getStudentQuizHistoryRequest } from "@/api/quiz.api";
import { getStudentProfileRequest } from "@/api/profile.api";
import { getStudentPackageByIdRequest } from "@/api/package.api";
import { ModuleAction } from "@/components/modules/ModuleAction";
import { ModuleBadge } from "@/components/modules/ModuleBadge";
import { ModuleStatistic } from "@/components/modules/ModuleStatistic";

const getMaterialUrl = (path: string) =>
  `${import.meta.env.VITE_API_URL?.replace("/api/v1", "") || "http://localhost:3000"}${path}`;

export default function ModuleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const moduleQuery = useQuery({
    queryKey: ["student-module", id],
    queryFn: () => getStudentModuleByIdRequest(id as string),
    enabled: Boolean(id),
  });
  const historyQuery = useQuery({
    queryKey: ["student-quiz-history"],
    queryFn: getStudentQuizHistoryRequest,
  });
  const profileQuery = useQuery({ queryKey: ["student-profile"], queryFn: getStudentProfileRequest });
  const packageId = profileQuery.data?.studentProfile?.packageId;
  const packageQuery = useQuery({
    queryKey: ["student-active-package", packageId],
    queryFn: () => getStudentPackageByIdRequest(packageId as string),
    enabled: Boolean(packageId),
  });

  if (moduleQuery.isLoading || historyQuery.isLoading || profileQuery.isLoading || packageQuery.isLoading) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (moduleQuery.error || historyQuery.error || profileQuery.error || packageQuery.error || !moduleQuery.data) {
    return <div className="py-12 text-center text-slate-500">Modul tidak dapat dimuat.</div>;
  }

  const module = moduleQuery.data;
  const allowedModuleIds = new Set((packageQuery.data?.modules ?? []).map((entry) => entry.module.id));

  if (!packageId || !allowedModuleIds.has(module.id)) {
    return <div className="py-12 text-center text-slate-500">Modul ini tidak termasuk dalam paket aktif Anda.</div>;
  }

  const attempts = (historyQuery.data ?? []).filter((attempt) => attempt.quiz.moduleId === module.id);
  const status = attempts.some((attempt) => attempt.passed)
    ? "Selesai"
    : attempts.length > 0
      ? "Dipelajari"
      : "Belum Dimulai";
  const materialPaths = [...new Set([module.pdf, ...module.attachments.map((attachment) => attachment.filePath)].filter(
    (path): path is string => Boolean(path),
  ))];

  return (
    <div className="space-y-8">
      <Link to="/modules" className="inline-flex items-center gap-2 text-[#7d1c27] hover:underline">
        <ArrowLeft size={18} />
        Kembali ke Daftar Modul
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-slate-500">Pertemuan {module.orderNumber}</p>
            <h1 className="mt-2 text-3xl font-bold">{module.title}</h1>
            <div className="mt-5"><ModuleBadge status={status} /></div>
          </div>

          {materialPaths[0] && (
            <a href={getMaterialUrl(materialPaths[0])} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 self-start rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700 sm:self-auto">
              <Download size={18} />
              Unduh PPT/PDF
            </a>
          )}
        </div>

        <p className="mt-6 leading-8 text-slate-600">{module.description}</p>
      </div>

      <ModuleStatistic
        materialCount={materialPaths.length}
        duration={module.duration ? `${module.duration} Menit` : "Durasi belum tersedia"}
        totalQuiz={module.quizzes?.length ?? 0}
      />

      <ModuleAction moduleId={module.id} />
    </div>
  );
}