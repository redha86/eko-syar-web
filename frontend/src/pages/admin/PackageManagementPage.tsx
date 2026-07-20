import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  DollarSign,
  Calendar,
  Eye,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui";
import {
  createPackageRequest,
  deletePackageRequest,
  getPackagesRequest,
  updatePackageRequest,
} from "@/api/package.api";
import { getModulesRequest } from "@/api/module.api";

interface ModuleOption {
  id: string;
  title: string;
  slug?: string;
}

interface PackageItem {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  price: number;
  durationDays: number;
  isActive: boolean;
  modules?: Array<{ module?: ModuleOption | null }>;
}

interface PackageFormState {
  name: string;
  slug: string;
  description: string;
  price: string;
  durationDays: string;
  isActive: boolean;
  moduleIds: string[];
}

const emptyForm = (): PackageFormState => ({
  name: "",
  slug: "",
  description: "",
  price: "0",
  durationDays: "30",
  isActive: true,
  moduleIds: [],
});

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const generateSlug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

export default function PackageManagementPage() {
  const [packageList, setPackageList] = useState<PackageItem[]>([]);
  const [modules, setModules] = useState<ModuleOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDetail, setOpenDetail] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<PackageFormState>(emptyForm());

  const itemsPerPage = 6;

  const fetchPackages = async (page = currentPage) => {
    try {
      setLoading(true);
      setError(null);

      const params: Record<string, unknown> = {
        page,
        limit: itemsPerPage,
        sort: "createdAt",
        order: "desc",
      };

      if (searchQuery.trim()) {
        params.search = searchQuery.trim();
      }

      if (filterStatus) {
        params.isActive = filterStatus === "active";
      }

      const response = await getPackagesRequest(params);
      const payload = response.data?.data;
      const items = payload?.items || [];

      setPackageList(Array.isArray(items) ? items : []);
      setTotalItems(payload?.meta?.total ?? items.length ?? 0);
      setTotalPages(payload?.meta?.totalPages ?? 1);
    } catch (err: any) {
      setPackageList([]);
      setTotalItems(0);
      setTotalPages(1);
      setError(err.response?.data?.message || "Gagal memuat daftar paket.");
    } finally {
      setLoading(false);
    }
  };

  const fetchModules = async () => {
    try {
      const response = await getModulesRequest({ page: 1, limit: 100 });
      const payload = response.data?.data;
      const items = payload?.items || payload || [];
      setModules(Array.isArray(items) ? items.map((item: any) => ({ id: item.id, title: item.title, slug: item.slug })) : []);
    } catch (err) {
    }
  };

  useEffect(() => {
    fetchModules();
  }, []);

  useEffect(() => {
    fetchPackages(currentPage);
  }, [currentPage, filterStatus]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterStatus]);

  const resetForm = () => {
    setForm(emptyForm());
    setError(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setOpenAdd(true);
  };

  const handleOpenEdit = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    setForm({
      name: pkg.name,
      slug: pkg.slug,
      description: pkg.description || "",
      price: String(pkg.price),
      durationDays: String(pkg.durationDays),
      isActive: pkg.isActive,
      moduleIds: pkg.modules?.map((entry) => entry.module?.id).filter(Boolean) as string[] || [],
    });
    setOpenEdit(true);
  };

  const handleOpenDetail = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    setOpenDetail(true);
  };

  const handleAddPackage = async () => {
    if (!form.name || !form.slug || !form.price || !form.durationDays) {
      setError("Nama, slug, harga, dan durasi wajib diisi.");
      return;
    }

    try {
      setSaving(true);
      setError(null);
      await createPackageRequest({
        name: form.name,
        slug: form.slug,
        description: form.description,
        price: Number(form.price),
        durationDays: Number(form.durationDays),
        isActive: form.isActive,
        moduleIds: form.moduleIds,
      });
      setOpenAdd(false);
      resetForm();
      await fetchPackages(1);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menambahkan paket.");
    } finally {
      setSaving(false);
    }
  };

  const handleEditPackage = async () => {
    if (!selectedPackage) return;
    if (!form.name || !form.slug || !form.price || !form.durationDays) {
      setError("Nama, slug, harga, dan durasi wajib diisi.");
      return;
    }

    try {
      setSaving(true);
      setError(null);
      await updatePackageRequest(selectedPackage.id, {
        name: form.name,
        slug: form.slug,
        description: form.description,
        price: Number(form.price),
        durationDays: Number(form.durationDays),
        isActive: form.isActive,
        moduleIds: form.moduleIds,
      });
      setOpenEdit(false);
      resetForm();
      await fetchPackages(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal memperbarui paket.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePackage = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus paket ini?")) return;

    try {
      await deletePackageRequest(id);
      await fetchPackages(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menghapus paket.");
    }
  };

  const handleNameChange = (value: string) => {
    setForm((prev) => ({ ...prev, name: value, slug: generateSlug(value) }));
  };

  const handleModuleToggle = (moduleId: string) => {
    setForm((prev) => ({
      ...prev,
      moduleIds: prev.moduleIds.includes(moduleId)
        ? prev.moduleIds.filter((id) => id !== moduleId)
        : [...prev.moduleIds, moduleId],
    }));
  };

  const activePackages = useMemo(() => packageList.filter((item) => item.isActive).length, [packageList]);
  const highestPrice = useMemo(() => (packageList.length ? Math.max(...packageList.map((item) => item.price)) : 0), [packageList]);
  const pageNumbers = useMemo(() => Array.from({ length: totalPages }, (_, index) => index + 1), [totalPages]);
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Paket Belajar</h1>
          <p className="text-slate-500">Kelola paket langganan, status, modul, quiz, dan detail paket dari backend.</p>
        </div>
        <Button onClick={handleOpenAdd} className="flex items-center gap-2">
          <Plus size={18} />
          Tambah Paket
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-blue-100 p-3 text-[#7d1c27]">
            <Package size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Paket</p>
            <h3 className="text-2xl font-bold">{totalItems}</h3>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-green-100 p-3 text-green-600">
            <DollarSign size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Harga Tertinggi</p>
            <h3 className="text-2xl font-bold">{formatCurrency(highestPrice)}</h3>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Paket Aktif</p>
            <h3 className="text-2xl font-bold">{activePackages}</h3>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari paket berdasarkan nama atau deskripsi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="">Semua Status</option>
          <option value="active">Aktif</option>
          <option value="inactive">Nonaktif</option>
        </select>
      </div>

      {error && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
              <tr className="border-b border-slate-200 text-left text-sm font-semibold text-slate-700">
                <th className="px-6 py-4">Nama Paket</th>
                <th className="px-6 py-4">Harga</th>
                <th className="px-6 py-4">Durasi</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-500">Memuat paket...</td>
                </tr>
              ) : packageList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                      <p className="font-semibold text-slate-700">Belum ada paket.</p>
                      <p className="text-sm">Buat paket baru untuk memulai.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                packageList.map((pkg) => (
                  <tr key={pkg.id} className="border-b border-slate-100 transition hover:bg-blue-50/50">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900">{pkg.name}</div>
                      <div className="text-sm text-slate-500">{pkg.description || "Tidak ada deskripsi"}</div>
                    </td>
                    <td className="px-6 py-4 font-bold text-[#7d1c27]">{formatCurrency(pkg.price)}</td>
                    <td className="px-6 py-4 text-slate-600">{pkg.durationDays} Hari</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${pkg.isActive ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-700"}`}>
                        {pkg.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleOpenDetail(pkg)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#7d1c27]" title="Detail">
                          <Eye size={16} />
                        </button>
                        <button onClick={() => handleOpenEdit(pkg)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#7d1c27]" title="Edit">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDeletePackage(pkg.id)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" title="Hapus">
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

        {!loading && packageList.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p>Menampilkan {packageList.length} dari {totalItems} paket</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1}>
                <ChevronLeft size={16} />
                Sebelumnya
              </Button>
              <div className="flex items-center gap-1">
                {pageNumbers.map((page) => (
                  <button key={page} onClick={() => setCurrentPage(page)} className={`h-9 w-9 rounded-lg border text-sm font-semibold ${currentPage === page ? "border-blue-500 bg-blue-500 text-white" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`}>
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-xl font-bold text-slate-800">Tambah Paket Baru</h2>
            <div className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">Nama Paket</label>
                  <input value={form.name} onChange={(e) => handleNameChange(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Slug</label>
                  <input value={form.slug} onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">Harga</label>
                  <input type="number" value={form.price} onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Durasi (Hari)</label>
                  <input type="number" value={form.durationDays} onChange={(e) => setForm((prev) => ({ ...prev, durationDays: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Deskripsi</label>
                <textarea value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))} className="h-24 w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((prev) => ({ ...prev, isActive: e.target.checked }))} />
                <span className="text-sm font-semibold text-slate-700">Aktifkan paket</span>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-800">Assign Modul</h3>
                <div className="space-y-2">
                  {modules.map((module) => (
                    <label key={module.id} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700">
                      <input type="checkbox" checked={form.moduleIds.includes(module.id)} onChange={() => handleModuleToggle(module.id)} />
                      {module.title}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => { setOpenAdd(false); resetForm(); }}>Batal</Button>
                <Button onClick={handleAddPackage} disabled={saving}>{saving ? "Menyimpan..." : "Simpan"}</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {openEdit && selectedPackage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-xl font-bold text-slate-800">Edit Paket</h2>
            <div className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">Nama Paket</label>
                  <input value={form.name} onChange={(e) => handleNameChange(e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Slug</label>
                  <input value={form.slug} onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">Harga</label>
                  <input type="number" value={form.price} onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Durasi (Hari)</label>
                  <input type="number" value={form.durationDays} onChange={(e) => setForm((prev) => ({ ...prev, durationDays: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Deskripsi</label>
                <textarea value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))} className="h-24 w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((prev) => ({ ...prev, isActive: e.target.checked }))} />
                <span className="text-sm font-semibold text-slate-700">Aktifkan paket</span>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-800">Assign Modul</h3>
                <div className="space-y-2">
                  {modules.map((module) => (
                    <label key={module.id} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700">
                      <input type="checkbox" checked={form.moduleIds.includes(module.id)} onChange={() => handleModuleToggle(module.id)} />
                      {module.title}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => { setOpenEdit(false); resetForm(); }}>Batal</Button>
                <Button onClick={handleEditPackage} disabled={saving}>{saving ? "Menyimpan..." : "Simpan Perubahan"}</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {openDetail && selectedPackage && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Detail Paket</h2>
                <p className="text-sm text-slate-500">{selectedPackage.name}</p>
              </div>
              <Button variant="outline" onClick={() => setOpenDetail(false)}>Tutup</Button>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-500">Status</p>
                    <div className="flex items-center gap-2 font-semibold text-slate-800">
                      {selectedPackage.isActive ? <CheckCircle2 className="text-green-600" size={18} /> : <XCircle className="text-slate-500" size={18} />}
                      {selectedPackage.isActive ? "Aktif" : "Nonaktif"}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500">Harga</p>
                    <p className="font-semibold text-[#7d1c27]">{formatCurrency(selectedPackage.price)}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">Deskripsi</p>
                <p className="mt-2 text-slate-700">{selectedPackage.description || "Tidak ada deskripsi."}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-800">Modul yang terhubung</p>
                <div className="mt-3 space-y-2">
                  {(selectedPackage.modules?.length ? selectedPackage.modules : []).map((entry, index) => (
                    <div key={entry.module?.id || index} className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-600">
                      {entry.module?.title || "Modul"}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
