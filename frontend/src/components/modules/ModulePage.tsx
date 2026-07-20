import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ModuleCard, type StudentModuleCardItem } from "@/components/modules/ModuleCard";
import { ModuleHeader } from "@/components/modules/ModuleHeader";
import { ModuleSearch } from "@/components/modules/ModuleSearch";
import { getStudentModulesRequest } from "@/api/module.api";
import { getStudentQuizHistoryRequest } from "@/api/quiz.api";
import { getStudentProfileRequest } from "@/api/profile.api";
import { getStudentPackageByIdRequest } from "@/api/package.api";

export default function ModulePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const modulesQuery = useQuery({
    queryKey: ["student-modules"],
    queryFn: () => getStudentModulesRequest({ status: "PUBLISHED", limit: 100 }),
  });
  const historyQuery = useQuery({
    queryKey: ["student-quiz-history"],
    queryFn: getStudentQuizHistoryRequest,
  });
  const profileQuery = useQuery({
    queryKey: ["student-profile"],
    queryFn: getStudentProfileRequest,
  });
  const packageId = profileQuery.data?.studentProfile?.packageId;
  const packageQuery = useQuery({
    queryKey: ["student-active-package", packageId],
    queryFn: () => getStudentPackageByIdRequest(packageId as string),
    enabled: Boolean(packageId),
  });

  const allowedModuleIds = new Set((packageQuery.data?.modules ?? []).map((entry) => entry.module.id));

  const modules = (modulesQuery.data?.items ?? [])
    .filter((module) => allowedModuleIds.has(module.id))
    .map((module) => {
    const attempts = (historyQuery.data ?? []).filter((attempt) => attempt.quiz.moduleId === module.id);
    const status: StudentModuleCardItem["status"] = attempts.some((attempt) => attempt.passed)
      ? "Selesai"
      : attempts.length > 0
        ? "Dipelajari"
        : "Belum Dimulai";

    return {
      id: module.id,
      meeting: `Pertemuan ${module.orderNumber}`,
      title: module.title,
      duration: module.duration ? `${module.duration} Menit` : "Durasi belum tersedia",
      status,
    };
    });

  const filteredModules = modules.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.meeting.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <ModuleHeader />

      <ModuleSearch value={searchQuery} onChange={setSearchQuery} />

      {modulesQuery.isLoading || historyQuery.isLoading || profileQuery.isLoading || packageQuery.isLoading ? (
        <div className="flex h-48 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
        </div>
      ) : modulesQuery.error || historyQuery.error || profileQuery.error || packageQuery.error ? (
        <div className="text-center py-12 text-slate-500">
          Gagal memuat modul pembelajaran.
        </div>
      ) : !packageId ? (
        <div className="text-center py-12 text-slate-500">
          Anda belum memiliki paket belajar aktif.
        </div>
      ) : filteredModules.length === 0 ? (
        <div className="text-center py-12 text-slate-500">
          Tidak ada modul ditemukan.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredModules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>
      )}
    </div>
  );
}