import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  BookOpen,
  FileText,
  Clock,
  Check,
  Archive,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui";
import {
  getModulesRequest,
  createModuleRequest,
  updateModuleRequest,
  deleteModuleRequest,
  publishModuleRequest,
  archiveModuleRequest,
  uploadModulePdfRequest,
  uploadModuleThumbnailRequest,
} from "@/api/module.api";

interface ModuleItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  duration: number;
  orderNumber: number;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  pdf?: string | null;
  thumbnail?: string | null;
}

export default function ModuleManagementPage() {
  const [moduleList, setModuleList] = useState<ModuleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [sortBy, setSortBy] = useState("orderNumber");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedModule, setSelectedModule] = useState<ModuleItem | null>(null);

  const [formTitle, setFormTitle] = useState("");
  const [formSlug, setFormSlug] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formDuration, setFormDuration] = useState(30);
  const [formOrderNumber, setFormOrderNumber] = useState(1);

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const itemsPerPage = 8;

  const fetchModules = async (page = currentPage) => {
    try {
      setLoading(true);
      setError(null);

      const params: any = {
        page,
        limit: itemsPerPage,
      };

      if (searchQuery.trim()) {
        params.search = searchQuery.trim();
      }
      if (filterStatus) {
        params.status = filterStatus;
      }
      if (sortBy) {
        params.sort = sortBy;
      }
      if (sortOrder) {
        params.order = sortOrder;
      }

      const response = await getModulesRequest(params);
      const payload = response.data?.data;
      const items = payload?.items || payload || [];

      setModuleList(Array.isArray(items) ? items : []);
      setTotalItems(payload?.meta?.total ?? items.length ?? 0);
      setTotalPages(payload?.meta?.totalPages ?? 1);
    } catch (err: any) {
      setModuleList([]);
      setTotalItems(0);
      setTotalPages(1);
      setError(err.response?.data?.message || "Gagal memuat daftar modul.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModules(currentPage);
  }, [currentPage, filterStatus, sortBy, sortOrder]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterStatus, sortBy, sortOrder]);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  };

  const handleTitleChange = (val: string) => {
    setFormTitle(val);
    setFormSlug(generateSlug(val));
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleOpenAdd = () => {
    setFormTitle("");
    setFormSlug("");
    setFormDescription("");
    setFormDuration(30);
    setFormOrderNumber(moduleList.length + 1);
    setPdfFile(null);
    setThumbnailFile(null);
    setError(null);
    setOpenAdd(true);
  };

  const handleOpenEdit = (mod: ModuleItem) => {
    setSelectedModule(mod);
    setFormTitle(mod.title);
    setFormSlug(mod.slug);
    setFormDescription(mod.description);
    setFormDuration(mod.duration);
    setFormOrderNumber(mod.orderNumber);
    setPdfFile(null);
    setThumbnailFile(null);
    setError(null);
    setOpenEdit(true);
  };

  const getFileUrl = (path?: string | null) => {
    if (!path) return "";

    const baseUrl = (import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1")
      .replace(/\/api\/v1\/?$/, "")
      .replace(/\/api\/v2\/?$/, "");

    return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
  };

  const handleDownloadPdf = (module: ModuleItem) => {
    const fileUrl = getFileUrl(module.pdf);
    if (!fileUrl) {
      setError("Modul ini belum memiliki file PDF/PPT.");
      return;
    }

    const anchor = document.createElement("a");
    anchor.href = fileUrl;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.download = module.title.replace(/\s+/g, "-").toLowerCase();
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleAddModule = async () => {
    if (!formTitle || !formSlug || !formDescription) {
      setError("Harap isi semua field wajib.");
      return;
    }

    try {
      setUploading(true);
      setError(null);

      const response = await createModuleRequest({
        title: formTitle,
        slug: formSlug,
        description: formDescription,
        duration: Number(formDuration),
        orderNumber: Number(formOrderNumber),
      });

      const newModule = response.data?.data;
      if (newModule?.id) {
        if (pdfFile) {
          await uploadModulePdfRequest(newModule.id, pdfFile);
        }
        if (thumbnailFile) {
          await uploadModuleThumbnailRequest(newModule.id, thumbnailFile);
        }
      }

      setOpenAdd(false);
      setCurrentPage(1);
      await fetchModules(1);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menambahkan modul.");
    } finally {
      setUploading(false);
    }
  };

  const handleEditModule = async () => {
    if (!selectedModule) return;
    if (!formTitle || !formSlug || !formDescription) {
      setError("Harap isi semua field wajib.");
      return;
    }

    try {
      setUploading(true);
      setError(null);

      await updateModuleRequest(selectedModule.id, {
        title: formTitle,
        slug: formSlug,
        description: formDescription,
        duration: Number(formDuration),
        orderNumber: Number(formOrderNumber),
      });

      if (pdfFile) {
        await uploadModulePdfRequest(selectedModule.id, pdfFile);
      }
      if (thumbnailFile) {
        await uploadModuleThumbnailRequest(selectedModule.id, thumbnailFile);
      }

      setOpenEdit(false);
      await fetchModules(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal memperbarui modul.");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteModule = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus modul ini?")) return;

    try {
      await deleteModuleRequest(id);
      await fetchModules(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menghapus modul.");
    }
  };

  const handlePublishModule = async (id: string) => {
    try {
      await publishModuleRequest(id);
      await fetchModules(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal mempublikasikan modul.");
    }
  };

  const handleArchiveModule = async (id: string) => {
    try {
      await archiveModuleRequest(id);
      await fetchModules(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal mengarsipkan modul.");
    }
  };

  const totalModules = moduleList.length;
  const publishedModules = useMemo(() => moduleList.filter((m) => m.status === "PUBLISHED").length, [moduleList]);
  const totalDuration = useMemo(() => moduleList.reduce((sum, m) => sum + (m.duration || 0), 0), [moduleList]);

  const pageNumbers = useMemo(() => {
    const pages = [] as number[];
    for (let index = 1; index <= totalPages; index += 1) {
      pages.push(index);
    }
    return pages;
  }, [totalPages]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Manajemen Modul</h1>
          <p className="mt-1 text-slate-500">
            Kelola materi pembelajaran, upload PDF/PPT, dan atur urutan pertemuan.
          </p>
        </div>
        <Button onClick={handleOpenAdd} className="flex items-center gap-2 self-start sm:self-auto">
          <Plus size={18} />
          Tambah Modul
        </Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-[#7d1c27]">
              <BookOpen size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Modul</p>
              <h3 className="text-2xl font-bold text-slate-900">{totalModules}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-green-100 p-3 text-green-600">
              <FileText size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Modul Terbit</p>
              <h3 className="text-2xl font-bold text-slate-900">{publishedModules}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Durasi</p>
              <h3 className="text-2xl font-bold text-slate-900">{totalDuration} Menit</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Cari judul atau deskripsi..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-blue-500"
          >
            <option value="">Semua Status</option>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-blue-500"
          >
            <option value="orderNumber">Urut Pertemuan</option>
            <option value="title">Judul</option>
            <option value="duration">Durasi</option>
            <option value="createdAt">Tanggal Dibuat</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
            className="rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-blue-500"
          >
            <option value="asc">Naik</option>
            <option value="desc">Turun</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/75 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Pertemuan</th>
                <th className="px-6 py-4">Judul Modul</th>
                <th className="px-6 py-4">Durasi</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">File</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    Memuat data modul...
                  </td>
                </tr>
              ) : moduleList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                      <p className="font-semibold text-slate-700">Tidak ada modul ditemukan.</p>
                      <p className="text-sm">Silakan tambah modul baru atau ubah filter pencarian.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                moduleList.map((m) => (
                  <tr key={m.id} className="transition hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-medium text-slate-800">Pertemuan {m.orderNumber}</td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900">{m.title}</div>
                      <div className="text-xs text-slate-500 line-clamp-1">{m.description}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{m.duration} Menit</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          m.status === "PUBLISHED"
                            ? "bg-green-100 text-green-700"
                            : m.status === "ARCHIVED"
                            ? "bg-slate-100 text-slate-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {m.pdf ? (
                        <button
                          onClick={() => handleDownloadPdf(m)}
                          className="inline-flex items-center gap-1 text-[#7d1c27] hover:underline"
                        >
                          <Download size={14} />
                          Download
                        </button>
                      ) : (
                        <span className="text-slate-400">Belum ada file</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {m.status !== "PUBLISHED" && (
                          <button onClick={() => handlePublishModule(m.id)} title="Terbitkan" className="rounded-lg p-1.5 text-green-600 hover:bg-green-50">
                            <Check size={16} />
                          </button>
                        )}
                        {m.status === "PUBLISHED" && (
                          <button onClick={() => handleArchiveModule(m.id)} title="Arsipkan" className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100">
                            <Archive size={16} />
                          </button>
                        )}
                        <button onClick={() => handleOpenEdit(m)} title="Edit" className="rounded-lg p-1.5 text-[#7d1c27] hover:bg-blue-50">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDeleteModule(m.id)} title="Hapus" className="rounded-lg p-1.5 text-red-600 hover:bg-red-50">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && moduleList.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Menampilkan {moduleList.length} dari {totalItems} modul
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1}>
                <ChevronLeft size={16} />
                Sebelumnya
              </Button>
              <div className="flex items-center gap-1">
                {pageNumbers.map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-9 w-9 rounded-lg border text-sm font-semibold ${currentPage === page ? "border-blue-500 bg-blue-500 text-white" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <Button variant="outline" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage === totalPages}>
                Berikutnya
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>

      {openAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <h2 className="mb-4 text-xl font-bold text-slate-900">Tambah Modul Baru</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Judul Modul *</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Contoh: Pengenalan Ekonomi Syariah"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Slug *</label>
                <input
                  type="text"
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="pengenalan-ekonomi-syariah"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Deskripsi *</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="h-24 w-full resize-none rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Deskripsi singkat mengenai modul ini..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Pertemuan Ke- *</label>
                  <input
                    type="number"
                    value={formOrderNumber}
                    onChange={(e) => setFormOrderNumber(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Durasi (Menit) *</label>
                  <input
                    type="number"
                    value={formDuration}
                    onChange={(e) => setFormDuration(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">File PDF/PPT</label>
                <input
                  type="file"
                  accept=".pdf,.ppt,.pptx"
                  onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Thumbnail Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setOpenAdd(false)} disabled={uploading}>
                Batal
              </Button>
              <Button onClick={handleAddModule} disabled={uploading}>
                {uploading ? "Menyimpan..." : "Simpan"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {openEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <h2 className="mb-4 text-xl font-bold text-slate-900">Edit Modul</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Judul Modul *</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Contoh: Pengenalan Ekonomi Syariah"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Slug *</label>
                <input
                  type="text"
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="pengenalan-ekonomi-syariah"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Deskripsi *</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="h-24 w-full resize-none rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  placeholder="Deskripsi singkat mengenai modul ini..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Pertemuan Ke- *</label>
                  <input
                    type="number"
                    value={formOrderNumber}
                    onChange={(e) => setFormOrderNumber(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Durasi (Menit) *</label>
                  <input
                    type="number"
                    value={formDuration}
                    onChange={(e) => setFormDuration(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">File PDF/PPT</label>
                <input
                  type="file"
                  accept=".pdf,.ppt,.pptx"
                  onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
                />
                {selectedModule?.pdf && (
                  <p className="mt-1 text-xs text-slate-500">
                    File saat ini: <span className="font-semibold">{selectedModule.pdf.split("/").pop()}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Thumbnail Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setThumbnailFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100"
                />
                {selectedModule?.thumbnail && (
                  <p className="mt-1 text-xs text-slate-500">
                    Thumbnail saat ini: <span className="font-semibold">{selectedModule.thumbnail.split("/").pop()}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setOpenEdit(false)} disabled={uploading}>
                Batal
              </Button>
              <Button onClick={handleEditModule} disabled={uploading}>
                {uploading ? "Menyimpan..." : "Simpan"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
