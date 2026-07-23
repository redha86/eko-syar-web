import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Trophy } from "lucide-react";

import { LeaderboardHeader } from "@/components/leaderboard/LeaderboardHeader";
import { getStudentDashboardRequest } from "@/api/dashboard.api";
import { getStudentCertificatesRequest } from "@/api/certificate.api";
import { getModulesRequest } from "@/api/module.api";
import { getStudentProfileRequest } from "@/api/profile.api";
import { getLeaderboardRequest } from "@/api/getLeaderboardRequest.api";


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
  const leaderboardQuery = useQuery({
    queryKey: ["leaderboard"],
    queryFn: getLeaderboardRequest,
    refetchInterval: 10000,
  });
  console.log("Leaderboard:", leaderboardQuery.data);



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

    const leaderboard = leaderboardQuery.data?.items || [];

    const myLeaderboard = leaderboard.find(
      (item: any) => item.id === profile?.id
    );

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
      rank: myLeaderboard?.rank ?? 0,
    };
  }, [
    profileQuery.data,
    leaderboardQuery.data,
    dashboardQuery.data,
    completedQuizzes,
    completedModules,
    totalModules,
    certificateCount,
    points,
  ]);

  const leaderboard = leaderboardQuery.data?.items || [];

  const topTen = leaderboard.slice(0, 10);

  const myLeaderboard = leaderboard.find(
    (item: any) => item.id === row.id
  );
  return (
    <div className="space-y-8">
      <LeaderboardHeader />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50 text-left text-sm font-semibold text-slate-700">
              <tr>
                <th className="whitespace-nowrap px-4 py-4">Rank</th>
                <th className="whitespace-nowrap px-4 py-4">Mahasiswa</th>
                <th className="whitespace-nowrap px-4 py-4">Paket</th>
                <th className="whitespace-nowrap px-4 py-4">Completed Quizzes</th>
                <th className="whitespace-nowrap px-4 py-4">Completed Modules</th>
                <th className="whitespace-nowrap px-4 py-4">Certificates</th>
                <th className="whitespace-nowrap px-4 py-4">Total Points</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    Memuat leaderboard...
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-10 text-center text-slate-500"
                  >
                    Gagal memuat leaderboard.
                  </td>
                </tr>
              ) : (
                topTen.map((student: any) => (
                  <tr
                    key={student.id}
                    className={`border-t border-slate-100 ${student.id === row.id
                        ? "bg-[#7d1c27]/10"
                        : ""
                      }`}
                  >
                    <td className="px-4 py-4 font-semibold text-[#7d1c27]">
                      #{student.rank}
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-semibold">
                        {student.name}
                      </p>

                      <p className="text-sm text-slate-500">
                        {student.email}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      {student.packageName}
                    </td>

                    <td className="px-4 py-4">
                      {student.completedQuizzes}
                    </td>

                    <td className="px-4 py-4">
                      {student.completedModules}/{student.totalModules}
                    </td>

                    <td className="px-4 py-4">
                      {student.certificates}
                    </td>

                    <td className="px-4 py-4 font-semibold text-[#7d1c27]">
                      {student.points}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>


        {/* Mobile */}
<div className="block md:hidden">

  {isLoading ? (
    <div className="py-10 text-center text-slate-500">
      Memuat leaderboard...
    </div>
  ) : isError ? (
    <div className="py-10 text-center text-slate-500">
      Gagal memuat leaderboard.
    </div>
  ) : (
    <>
      {/* Top 10 */}
      <div className="border-b border-slate-200">

        <div className="px-4 py-4">
          <h3 className="text-lg font-bold">
            Top 10 Leaderboard
          </h3>
        </div>

        <div className="divide-y divide-slate-200">

          {topTen.map((student: any) => (

            <div
              key={student.id}
              className={`flex items-center justify-between px-4 py-4 ${
                student.id === row.id
                  ? "bg-[#7d1c27]/10"
                  : "bg-white"
              }`}
            >

              <div className="flex items-center gap-3">

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-white ${
                    student.rank === 1
                      ? "bg-yellow-500"
                      : student.rank === 2
                      ? "bg-slate-400"
                      : student.rank === 3
                      ? "bg-amber-700"
                      : "bg-[#7d1c27]"
                  }`}
                >
                  #{student.rank}
                </div>

                <div>

                  <p className="font-semibold text-slate-900">
                    {student.name}
                  </p>

                  <p className="text-xs text-slate-500">
                    {student.packageName}
                  </p>

                </div>

              </div>

              <div className="text-right">

                <p className="font-bold text-[#7d1c27] text-lg">
                  {student.points}
                </p>

                <p className="text-xs text-slate-500">
                  pts
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </>
  )}

</div>

        {!isLoading && !isError && myLeaderboard && (
          <div className="border-t border-slate-200 bg-slate-50 p-5">
            <h3 className="mb-4 text-lg font-bold">
              Peringkat Anda
            </h3>

            <div className="rounded-2xl border border-[#7d1c27] bg-[#7d1c27]/10 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg">
                    {myLeaderboard.name}
                  </p>

                  <p className="text-sm text-slate-500">
                    {myLeaderboard.email}
                  </p>
                </div>

                <div className="rounded-full bg-[#7d1c27] px-4 py-2 font-bold text-white">
                  #{myLeaderboard.rank}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
                <div>
                  <p className="text-sm text-slate-500">
                    Paket
                  </p>

                  <p className="font-semibold">
                    {myLeaderboard.packageName}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Quiz
                  </p>

                  <p className="font-semibold">
                    {myLeaderboard.completedQuizzes}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Module
                  </p>

                  <p className="font-semibold">
                    {myLeaderboard.completedModules}/
                    {myLeaderboard.totalModules}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Points
                  </p>

                  <p className="font-bold text-[#7d1c27]">
                    {myLeaderboard.points}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}