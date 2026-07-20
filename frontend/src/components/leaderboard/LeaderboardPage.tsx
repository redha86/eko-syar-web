import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Trophy } from "lucide-react";

import { LeaderboardHeader } from "@/components/leaderboard/LeaderboardHeader";
import { getStudentDashboardRequest } from "@/api/dashboard.api";
import { getStudentCertificatesRequest } from "@/api/certificate.api";
import { getModulesRequest } from "@/api/module.api";
import { getStudentProfileRequest } from "@/api/profile.api";

export default function LeaderboardPage() {
  const dashboardQuery = useQuery({
    queryKey: ["student-dashboard"],
    queryFn: getStudentDashboardRequest,
    refetchInterval: 10000,
  });
  const certificatesQuery = useQuery({
    queryKey: ["student-leaderboard-certificates"],
    queryFn: () => getStudentCertificatesRequest({ page: 1, limit: 500 }),
    refetchInterval: 10000,
  });
  const modulesQuery = useQuery({
    queryKey: ["student-leaderboard-modules"],
    queryFn: () => getModulesRequest({ page: 1, limit: 1 }),
    refetchInterval: 10000,
  });
  const profileQuery = useQuery({
    queryKey: ["student-profile"],
    queryFn: getStudentProfileRequest,
    refetchInterval: 10000,
  });

  const isLoading = dashboardQuery.isLoading || certificatesQuery.isLoading || modulesQuery.isLoading || profileQuery.isLoading;
  const isError = dashboardQuery.isError || certificatesQuery.isError || modulesQuery.isError || profileQuery.isError;

  const modulePayload = modulesQuery.data?.data?.data || modulesQuery.data?.data;
  const totalModules = Number(modulePayload?.meta?.total || 0);
  const completedQuizzes = Number(dashboardQuery.data?.stats?.completedQuizzesCount || 0);
  const completionPercentage = Number(dashboardQuery.data?.stats?.completionPercentage || dashboardQuery.data?.profile?.progress || 0);
  const completedModules = totalModules > 0 ? Math.round((completionPercentage / 100) * totalModules) : 0;
  const certificateCount = Number(certificatesQuery.data?.items?.length || 0);
  const points = completionPercentage;

  const row = useMemo(() => {
    const profile = profileQuery.data;
    return {
      id: profile?.id || "self",
      name: profile?.name || "Mahasiswa",
      email: profile?.email || "-",
      packageName: dashboardQuery.data?.profile?.packageName || "Gratis",
      completedQuizzes,
      completedModules,
      totalModules,
      certificates: certificateCount,
      points,
    };
  }, [profileQuery.data, dashboardQuery.data, completedQuizzes, completedModules, totalModules, certificateCount, points]);

  return (
    <div className="space-y-8">
      <LeaderboardHeader />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Completed Quizzes</p>
          <p className="text-2xl font-bold">{completedQuizzes}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Completed Modules</p>
          <p className="text-2xl font-bold">{completedModules}/{totalModules}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Certificates</p>
          <p className="text-2xl font-bold">{certificateCount}</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50 text-left text-sm font-semibold text-slate-700">
              <tr>
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Mahasiswa</th>
                <th className="px-6 py-4">Paket</th>
                <th className="px-6 py-4">Completed Quizzes</th>
                <th className="px-6 py-4">Completed Modules</th>
                <th className="px-6 py-4">Certificates</th>
                <th className="px-6 py-4">Total Points</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-slate-500">Memuat leaderboard...</td>
                </tr>
              ) : isError ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-slate-500">Gagal memuat leaderboard.</td>
                </tr>
              ) : (
                <tr className="border-t border-slate-100 bg-[#7d1c27]/5">
                  <td className="px-6 py-4 font-semibold text-[#7d1c27]">#1</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-900">{row.name}</p>
                    <p className="text-sm text-slate-500">{row.email}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{row.packageName}</td>
                  <td className="px-6 py-4 text-slate-700">{row.completedQuizzes}</td>
                  <td className="px-6 py-4 text-slate-700">{row.completedModules}/{row.totalModules}</td>
                  <td className="px-6 py-4 text-slate-700">{row.certificates}</td>
                  <td className="px-6 py-4 font-semibold text-[#7d1c27]">{row.points}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!isLoading && !isError ? (
          <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <Trophy size={16} className="text-[#7d1c27]" />
              <span>Peringkat Anda diperbarui otomatis dari data.</span>
            </div>
            <span className="font-semibold text-[#7d1c27]">Anda</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}