import { useEffect, useMemo, useState } from "react";
import { Plus, Search, ScrollText, Award, Calendar, ChevronLeft, ChevronRight, Eye, Download } from "lucide-react";
import { Button } from "@/components/ui";
import { getCertificatesRequest, generateCertificateRequest, downloadCertificateRequest } from "@/api/certificate.api";
import { getStudentsRequest } from "@/api/student.api";
import { getModulesRequest } from "@/api/module.api";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface CertificateItem {
  id: string;
  certificateNumber: string;
  fileUrl?: string;
  generatedAt?: string;
  student?: {
    user?: { name?: string; email?: string };
  };
  module?: { title?: string };
}

interface StudentOption {
  id: string;
  name: string;
}

interface ModuleOption {
  id: string;
  title: string;
}

const getBackendErrorMessage = (error: unknown, fallback: string) => {
  const requestError = error as { response?: { data?: { message?: string | string[] } } };
  const message = requestError.response?.data?.message;
  if (Array.isArray(message) && message.length > 0) {
    return message[0];
  }
  if (typeof message === "string" && message.trim().length > 0) {
    return message;
  }
  return fallback;
};

export default function CertificateManagementPage() {
  const [certificateList, setCertificateList] = useState<CertificateItem[]>([]);
  const [students, setStudents] = useState<StudentOption[]>([]);
  const [modules, setModules] = useState<ModuleOption[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [formStudent, setFormStudent] = useState("");
  const [formModule, setFormModule] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const itemsPerPage = 8;

  const fetchCertificates = async (page = currentPage) => {
    try {
      setLoading(true);
      setError(null);
      const params: Record<string, unknown> = { page, limit: itemsPerPage, sort: "generatedAt", order: "desc" };
      if (searchQuery.trim()) params.search = searchQuery.trim();

      const response = await getCertificatesRequest(params);
      const payload = response.data?.data;
      const items = payload?.items || [];
      setCertificateList(Array.isArray(items) ? items : []);
      setTotalItems(payload?.meta?.total ?? items.length ?? 0);
      setTotalPages(payload?.meta?.totalPages ?? 1);
    } catch (err: any) {
      setCertificateList([]);
      setTotalItems(0);
      setTotalPages(1);
      setError(getBackendErrorMessage(err, "Gagal memuat daftar sertifikat."));
    } finally {
      setLoading(false);
    }
  };

  const fetchOptions = async () => {
    try {
      const [studentRes, moduleRes] = await Promise.all([
        getStudentsRequest({ page: 1, limit: 100 }),
        getModulesRequest({ page: 1, limit: 100 }),
      ]);

      const studentItems = studentRes.data?.data?.items || [];
      const moduleItems = moduleRes.data?.data?.items || moduleRes.data?.data || [];

      setStudents(
        Array.isArray(studentItems)
          ? studentItems
            .filter((item: any) => item.studentProfile?.id)
            .map((item: any) => ({ id: item.studentProfile.id, name: item.name || item.user?.name || "Mahasiswa" }))
          : []
      );
      setModules(
        Array.isArray(moduleItems)
          ? moduleItems.map((item: any) => ({ id: item.id, title: item.title || "Modul" }))
          : []
      );
    } catch (err) {
    }
  };

  useEffect(() => {
    fetchOptions();
  }, []);

  useEffect(() => {
    fetchCertificates(currentPage);
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(1);
    fetchCertificates(1);
  }, [searchQuery]);

  const handleOpenAdd = () => {
    setFormStudent("");
    setFormModule("");
    setError(null);
    setOpenAdd(true);
  };

  const handleAddCertificate = async () => {
    if (!formStudent || !formModule) {
      setError("Mahasiswa dan modul wajib dipilih.");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      await generateCertificateRequest({ studentId: formStudent, moduleId: formModule });
      setOpenAdd(false);
      await fetchCertificates(1);
      void queryClient.invalidateQueries({ queryKey: ["admin-leaderboard-certificates"] });
      void queryClient.invalidateQueries({ queryKey: ["student-leaderboard-certificates"] });
      void queryClient.invalidateQueries({ queryKey: ["student-dashboard"] });
      toast.success("Sertifikat berhasil diterbitkan.");
    } catch (err: any) {
      setError(getBackendErrorMessage(err, "Gagal menerbitkan sertifikat."));
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = async (cert: CertificateItem) => {
    try {
      const response = await downloadCertificateRequest(cert.id);
      const url = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${cert.certificateNumber}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(getBackendErrorMessage(err, "Gagal mengunduh sertifikat PDF."));
    }
  };

  const formatDate = (value?: string) => {
    if (!value) return "-";
    return new Date(value).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const pageNumbers = useMemo(() => Array.from({ length: totalPages }, (_, index) => index + 1), [totalPages]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Sertifikat</h1>
          <p className="text-slate-500">Kelola penerbitan, verifikasi, dan riwayat sertifikat kelulusan mahasiswa.</p>
        </div>
        <Button onClick={handleOpenAdd} className="flex items-center gap-2">
          <Plus size={18} />
          Terbitkan Sertifikat
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-blue-100 p-3 text-[#7d1c27]"><ScrollText size={24} /></div>
          <div>
            <p className="text-sm text-slate-500">Total Sertifikat</p>
            <h3 className="text-2xl font-bold">{totalItems}</h3>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-green-100 p-3 text-green-600"><Award size={24} /></div>
          <div>
            <p className="text-sm text-slate-500">Status Verifikasi</p>
            <h3 className="text-2xl font-bold">100% Valid</h3>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-purple-100 p-3 text-purple-600"><Calendar size={24} /></div>
          <div>
            <p className="text-sm text-slate-500">Diterbitkan Halaman Ini</p>
            <h3 className="text-2xl font-bold">{certificateList.length}</h3>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari sertifikat berdasarkan nomor atau nama mahasiswa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {error && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
              <tr className="border-b border-slate-200 text-left text-sm font-semibold text-slate-700">
                <th className="px-6 py-4">Nomor Sertifikat</th>
                <th className="px-6 py-4">Mahasiswa</th>
                <th className="px-6 py-4">Modul / Kursus</th>
                <th className="px-6 py-4">Tanggal Terbit</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="px-6 py-10 text-center text-slate-500">Memuat sertifikat...</td></tr>
              ) : certificateList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                      <p className="font-semibold text-slate-700">Belum ada sertifikat.</p>
                      <p className="text-sm">Terbitkan sertifikat baru atau ubah kata kunci pencarian.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                certificateList.map((c) => (
                  <tr key={c.id} className="border-b border-slate-100 transition hover:bg-blue-50/50">
                    <td className="px-6 py-4 font-semibold text-slate-800">{c.certificateNumber}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{c.student?.user?.name || "-"}</td>
                    <td className="px-6 py-4 text-slate-600">{c.module?.title || "-"}</td>
                    <td className="px-6 py-4 text-slate-600">{formatDate(c.generatedAt)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => navigate(`/admin/certificates/${c.id}`)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-600" title="Preview"><Eye size={16} /></button>
                        <button onClick={() => handleDownload(c)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-600" title="Download PDF"><Download size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && certificateList.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p>Menampilkan {certificateList.length} dari {totalItems} sertifikat</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1}><ChevronLeft size={16} />Sebelumnya</Button>
              <div className="flex items-center gap-1">
                {pageNumbers.map((page) => <button key={page} onClick={() => setCurrentPage(page)} className={`h-9 w-9 rounded-lg border text-sm font-semibold ${currentPage === page ? "border-blue-500 bg-blue-500 text-white" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`}>{page}</button>)}
              </div>
              <Button variant="outline" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage === totalPages}>Berikutnya<ChevronRight size={16} /></Button>
            </div>
          </div>
        )}
      </div>

      {openAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-xl font-bold text-slate-800">Terbitkan Sertifikat Baru</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Mahasiswa</label>
                <select value={formStudent} onChange={(e) => setFormStudent(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500">
                  <option value="">Pilih mahasiswa</option>
                  {students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Modul / Kursus</label>
                <select value={formModule} onChange={(e) => setFormModule(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500">
                  <option value="">Pilih modul</option>
                  {modules.map((module) => <option key={module.id} value={module.id}>{module.title}</option>)}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setOpenAdd(false)}>Batal</Button>
                <Button onClick={handleAddCertificate} disabled={saving}>{saving ? "Menerbitkan..." : "Terbitkan"}</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
