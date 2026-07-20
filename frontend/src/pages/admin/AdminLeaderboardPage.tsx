import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Search, Trophy } from "lucide-react";

import { getStudentsRequest } from "@/api/student.api";
import { getCertificatesRequest } from "@/api/certificate.api";
import { getModulesRequest } from "@/api/module.api";
import { getPackagesRequest } from "@/api/package.api";
import { Button } from "@/components/ui";

interface LeaderboardStudent {
  id: string;
  name: string;
  email: string;
  progress: number;
  packageName: string;
}

interface PackageOption {
  id: string;
  name: string;
}

const PAGE_SIZE = 10;

export default function AdminLeaderboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [packageFilter, setPackageFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const studentsQuery = useQuery({
    queryKey: ["admin-leaderboard-students", currentPage, searchQuery, packageFilter],
    queryFn: () =>
      getStudentsRequest({
        page: currentPage,
        limit: PAGE_SIZE,
        search: searchQuery.trim() || undefined,
        packageId: packageFilter || undefined,
      }),
    refetchInterval: 10000,
  });

  const certificatesQuery = useQuery({
    queryKey: ["admin-leaderboard-certificates"],
    queryFn: () => getCertificatesRequest({ page: 1, limit: 500, sort: "generatedAt", order: "desc" }),
    refetchInterval: 10000,
  });

  const modulesQuery = useQuery({
    queryKey: ["admin-leaderboard-modules"],
    queryFn: () => getModulesRequest({ page: 1, limit: 1 }),
  });

  const packagesQuery = useQuery({
    queryKey: ["admin-leaderboard-packages"],
    queryFn: () => getPackagesRequest({ page: 1, limit: 100, isActive: true }),
  });

  const studentsPayload = studentsQuery.data?.data?.data || studentsQuery.data?.data;
  const studentItems = (studentsPayload?.items || []) as any[];
  const totalStudents = studentsPayload?.meta?.total || 0;
  const totalPages = studentsPayload?.meta?.totalPages || 1;

  const packagePayload = packagesQuery.data?.data?.data || packagesQuery.data?.data;
  const packages = ((packagePayload?.items || packagePayload || []) as any[]).map((item) => ({
    id: item.id as string,
    name: (item.name as string) || "Paket",
  })) as PackageOption[];

  const certificatePayload = certificatesQuery.data?.data?.data || certificatesQuery.data?.data;
  const certificateItems = (certificatePayload?.items || []) as any[];

  const certificateCountByUserId = useMemo(() => {
    const map = new Map<string, number>();
    for (const certificate of certificateItems) {
      const userId = certificate.student?.user?.id as string | undefined;
      if (!userId) continue;
      map.set(userId, (map.get(userId) || 0) + 1);
    }
    return map;
  }, [certificateItems]);

  const totalModules = Number(modulesQuery.data?.data?.data?.meta?.total || modulesQuery.data?.data?.meta?.total || 0);

  const rows = useMemo(() => {
    const mapped = studentItems.map((student) => {
      const progress = Number(student.studentProfile?.progress || 0);
      return {
        id: student.id,
        name: student.name || "Mahasiswa",
        email: student.email || "-",
        progress,
        packageName: student.studentProfile?.package?.name || "Gratis",
      } satisfies LeaderboardStudent;
    });

    const sorted = [...mapped].sort((a, b) => b.progress - a.progress || a.name.localeCompare(b.name));
    return sorted;
  }, [studentItems]);

  const isLoading = studentsQuery.isLoading || certificatesQuery.isLoading || modulesQuery.isLoading || packagesQuery.isLoading;
  const isError = studentsQuery.isError || certificatesQuery.isError || modulesQuery.isError || packagesQuery.isError;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Leaderboard</h1>
          <p className="text-slate-500">Peringkat mahasiswa berdasarkan progres kuis dan penyelesaian pembelajaran.</p>
        </div>
        <div className="rounded-xl bg-[#7d1c27] p-3 text-white">
          <Trophy size={24} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Total Mahasiswa</p>
          <p className="text-2xl font-bold">{totalStudents}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Total Modul</p>
          <p className="text-2xl font-bold">{totalModules}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Total Sertifikat</p>
          <p className="text-2xl font-bold">{certificateItems.length}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-[#7d1c27]"
            placeholder="Cari mahasiswa..."
            value={searchQuery}
            onChange={(event) => {
              setCurrentPage(1);
              setSearchQuery(event.target.value);
            }}
          />
        </div>
        <select
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#7d1c27]"
          value={packageFilter}
          onChange={(event) => {
            setCurrentPage(1);
            setPackageFilter(event.target.value);
          }}
        >
          <option value="">Semua Paket</option>
          {packages.map((pkg) => (
            <option key={pkg.id} value={pkg.id}>{pkg.name}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-slate-50 text-left text-sm font-semibold text-slate-700">
              <tr>
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Mahasiswa</th>
                <th className="px-6 py-4">Paket</th>
                <th className="px-6 py-4">Quiz Completion</th>
                <th className="px-6 py-4">Module Completion</th>
                <th className="px-6 py-4">Certificate Completion</th>
                <th className="px-6 py-4">Student Points</th>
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
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-slate-500">Data leaderboard belum tersedia.</td>
                </tr>
              ) : (
                rows.map((student, index) => {
                  const rank = (currentPage - 1) * PAGE_SIZE + index + 1;
                  const completedModules = totalModules > 0 ? Math.round((student.progress / 100) * totalModules) : 0;
                  const certificates = certificateCountByUserId.get(student.id) || 0;
                  const points = student.progress;

                  return (
                    <tr key={student.id} className="border-t border-slate-100">
                      <td className="px-6 py-4 font-semibold">#{rank}</td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-900">{student.name}</p>
                        <p className="text-sm text-slate-500">{student.email}</p>
                      </td>
                      <td className="px-6 py-4 text-slate-700">{student.packageName}</td>
                      <td className="px-6 py-4 text-slate-700">{student.progress}%</td>
                      <td className="px-6 py-4 text-slate-700">{completedModules}/{totalModules}</td>
                      <td className="px-6 py-4 text-slate-700">{certificates}</td>
                      <td className="px-6 py-4 font-semibold text-[#7d1c27]">{points}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {!isLoading && !isError && rows.length > 0 ? (
          <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-sm text-slate-600">
            <p>Menampilkan {rows.length} mahasiswa</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" disabled={currentPage === 1} onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}>
                <ChevronLeft size={16} />
                Sebelumnya
              </Button>
              <span>Halaman {currentPage} / {totalPages}</span>
              <Button variant="outline" disabled={currentPage >= totalPages} onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}>
                Berikutnya
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
