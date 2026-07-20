import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Check,
  X,
  CreditCard,
  DollarSign,
  AlertCircle,
  Eye,
  Download,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui";
import { Badge } from "@/components/ui";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { EmptyState } from "@/components/common/EmptyState";
import {
  getTransactions,
  getTransactionById,
  approveTransaction,
  rejectTransaction,
  uploadPaymentProof,
} from "@/api/transaction.api";
import type {
  TransactionQueryParams,
  PaymentStatus,
} from "@/types/transaction";

const ITEMS_PER_PAGE = 8;

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const statusLabel: Record<PaymentStatus, string> = {
  PENDING: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  REFUNDED: "Refunded",
};

const statusVariant: Record<PaymentStatus, "warning" | "success" | "danger" | "default"> = {
  PENDING: "warning",
  APPROVED: "success",
  REJECTED: "danger",
  REFUNDED: "default",
};

export default function TransactionManagementPage() {
  const queryClient = useQueryClient();

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<PaymentStatus | "">("");
  const [currentPage, setCurrentPage] = useState(1);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [proofFile, setProofFile] = useState<File | null>(null);

  const debounceTimer = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 400);
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterStatus]);

  const queryParams: TransactionQueryParams = useMemo(
    () => ({
      page: currentPage,
      limit: ITEMS_PER_PAGE,
      sort: "createdAt",
      order: "desc",
      ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
      ...(filterStatus ? { status: filterStatus } : {}),
    }),
    [currentPage, debouncedSearch, filterStatus]
  );

  const {
    data: listData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["transactions", queryParams],
    queryFn: () => getTransactions(queryParams),
    placeholderData: (prev) => prev,
  });

  const transactions = listData?.items ?? [];
  const meta = listData?.meta;

  const {
    data: detailData,
    isLoading: detailLoading,
  } = useQuery({
    queryKey: ["transaction", selectedId],
    queryFn: () => getTransactionById(selectedId!),
    enabled: !!selectedId && detailOpen,
  });

  const approveMutation = useMutation({
    mutationFn: (id: string) => approveTransaction(id),
    onSuccess: () => {
      toast.success("Transaksi berhasil disetujui.");
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
    onError: (err: { response?: { data?: { message?: string } } }) => {
      toast.error(err.response?.data?.message || "Gagal menyetujui transaksi.");
    },
  });

  const rejectMutation = useMutation({
    mutationFn: (id: string) => rejectTransaction(id),
    onSuccess: () => {
      toast.success("Transaksi berhasil ditolak.");
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
    onError: (err: { response?: { data?: { message?: string } } }) => {
      toast.error(err.response?.data?.message || "Gagal menolak transaksi.");
    },
  });

  const uploadMutation = useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) =>
      uploadPaymentProof(id, file),
    onSuccess: () => {
      toast.success("Bukti pembayaran berhasil diunggah.");
      setProofFile(null);
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
    onError: (err: { response?: { data?: { message?: string } } }) => {
      toast.error(err.response?.data?.message || "Gagal mengunggah bukti pembayaran.");
    },
  });

  const handleApprove = useCallback(
    (id: string) => {
      if (!confirm("Apakah Anda yakin ingin menyetujui transaksi ini?")) return;
      approveMutation.mutate(id);
    },
    [approveMutation]
  );

  const handleReject = useCallback(
    (id: string) => {
      if (!confirm("Apakah Anda yakin ingin menolak transaksi ini?")) return;
      rejectMutation.mutate(id);
    },
    [rejectMutation]
  );

  const handleOpenDetail = useCallback((id: string) => {
    setSelectedId(id);
    setDetailOpen(true);
    setProofFile(null);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setDetailOpen(false);
    setSelectedId(null);
    setProofFile(null);
  }, []);

  const handleUploadProof = useCallback(() => {
    if (!detailData || !proofFile) return;
    uploadMutation.mutate({ id: detailData.id, file: proofFile });
  }, [detailData, proofFile, uploadMutation]);

  const handleDownloadProof = useCallback((paymentProof: string) => {
    const baseUrl = (import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1")
      .replace(/\/api\/v1\/?$/, "")
      .replace(/\/api\/v2\/?$/, "");
    const path = paymentProof.startsWith("/") ? paymentProof : `/${paymentProof}`;
    window.open(`${baseUrl}${path}`, "_blank", "noopener,noreferrer");
  }, []);

  const totalRevenue = useMemo(
    () => transactions.filter((t) => t.status === "APPROVED").reduce((acc, t) => acc + Number(t.amount || 0), 0),
    [transactions]
  );
  const pendingCount = useMemo(
    () => transactions.filter((t) => t.status === "PENDING").length,
    [transactions]
  );
  const pageNumbers = useMemo(
    () => Array.from({ length: meta?.totalPages ?? 1 }, (_, i) => i + 1),
    [meta?.totalPages]
  );

  const isActionLoading = approveMutation.isPending || rejectMutation.isPending;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Transaksi</h1>
        <p className="text-slate-500">Verifikasi pembayaran, kelola riwayat transaksi, dan pantau pendapatan.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-blue-100 p-3 text-[#7d1c27]"><CreditCard size={24} /></div>
          <div>
            <p className="text-sm text-slate-500">Total Transaksi</p>
            <h3 className="text-2xl font-bold">{meta?.total ?? 0}</h3>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-green-100 p-3 text-green-600"><DollarSign size={24} /></div>
          <div>
            <p className="text-sm text-slate-500">Total Pendapatan</p>
            <h3 className="text-2xl font-bold">{formatCurrency(totalRevenue)}</h3>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-yellow-100 p-3 text-yellow-600"><AlertCircle size={24} /></div>
          <div>
            <p className="text-sm text-slate-500">Menunggu Verifikasi</p>
            <h3 className="text-2xl font-bold">{pendingCount}</h3>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari transaksi berdasarkan invoice atau nama mahasiswa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as PaymentStatus | "")}
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="">Semua Status</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
              <tr className="border-b border-slate-200 text-left text-sm font-semibold text-slate-700">
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Mahasiswa</th>
                <th className="px-6 py-4">Paket</th>
                <th className="px-6 py-4">Jumlah</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6}>
                    <LoadingSpinner />
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <AlertCircle className="h-10 w-10 text-red-400" />
                      <p className="font-semibold text-red-600">Gagal memuat transaksi</p>
                      <p className="text-sm text-slate-500">
                        {(error as Error)?.message || "Terjadi kesalahan. Silakan coba lagi."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      title="Belum ada transaksi"
                      description="Tidak ada data yang cocok dengan filter saat ini."
                    />
                  </td>
                </tr>
              ) : (
                transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-slate-100 transition hover:bg-blue-50/50">
                    <td className="px-6 py-4 font-semibold text-slate-800">{transaction.invoiceNumber}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{transaction.student?.user?.name || "-"}</td>
                    <td className="px-6 py-4 text-slate-600">{transaction.package?.name || "-"}</td>
                    <td className="px-6 py-4 font-bold text-slate-800">{formatCurrency(transaction.amount)}</td>
                    <td className="px-6 py-4">
                      <Badge variant={statusVariant[transaction.status]}>
                        {statusLabel[transaction.status] || transaction.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleOpenDetail(transaction.id)}
                          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#7d1c27]"
                          title="Detail"
                        >
                          <Eye size={16} />
                        </button>
                        {transaction.status === "PENDING" && (
                          <>
                            <button
                              onClick={() => handleApprove(transaction.id)}
                              disabled={isActionLoading}
                              className="rounded-lg p-2 text-green-600 hover:bg-green-50 disabled:opacity-50"
                              title="Setujui"
                            >
                              <Check size={16} />
                            </button>
                            <button
                              onClick={() => handleReject(transaction.id)}
                              disabled={isActionLoading}
                              className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                              title="Tolak"
                            >
                              <X size={16} />
                            </button>
                          </>
                        )}
                        {transaction.paymentProof && (
                          <button
                            onClick={() => handleDownloadProof(transaction.paymentProof!)}
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            title="Unduh bukti"
                          >
                            <Download size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!isLoading && transactions.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Menampilkan {transactions.length} dari {meta?.total ?? 0} transaksi
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={16} />
                Sebelumnya
              </Button>
              <div className="flex items-center gap-1">
                {pageNumbers.map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`h-9 w-9 rounded-lg border text-sm font-semibold ${
                      currentPage === page
                        ? "border-blue-500 bg-blue-500 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <Button
                variant="outline"
                onClick={() => setCurrentPage((p) => Math.min(meta?.totalPages ?? 1, p + 1))}
                disabled={currentPage === (meta?.totalPages ?? 1)}
              >
                Berikutnya
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>

      {detailOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Detail Transaksi</h2>
                {detailData && (
                  <p className="text-sm text-slate-500">{detailData.invoiceNumber}</p>
                )}
              </div>
              <Button variant="outline" onClick={handleCloseDetail}>
                Tutup
              </Button>
            </div>

            {detailLoading ? (
              <LoadingSpinner />
            ) : detailData ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-500">Mahasiswa</p>
                      <p className="font-semibold text-slate-800">
                        {detailData.student?.user?.name || "-"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {detailData.student?.user?.email || ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Status</p>
                      <Badge variant={statusVariant[detailData.status]}>
                        {statusLabel[detailData.status]}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-sm text-slate-500">Paket</p>
                  <p className="mt-2 font-semibold text-slate-800">
                    {detailData.package?.name || "-"}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Invoice: {detailData.invoiceNumber}
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    Jumlah: {formatCurrency(detailData.amount)}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Dibuat: {detailData.createdAt ? new Date(detailData.createdAt).toLocaleString("id-ID") : "-"}
                  </p>
                  {detailData.paidAt && (
                    <p className="mt-1 text-xs text-slate-400">
                      Dibayar: {new Date(detailData.paidAt).toLocaleString("id-ID")}
                    </p>
                  )}
                  {detailData.approvedAt && (
                    <p className="mt-1 text-xs text-slate-400">
                      Disetujui: {new Date(detailData.approvedAt).toLocaleString("id-ID")}
                    </p>
                  )}
                  {detailData.rejectedAt && (
                    <p className="mt-1 text-xs text-slate-400">
                      Ditolak: {new Date(detailData.rejectedAt).toLocaleString("id-ID")}
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-200 p-4">
                  <p className="text-sm text-slate-500">Catatan</p>
                  <p className="mt-2 text-sm text-slate-700">
                    {detailData.notes || "Tidak ada catatan."}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Bukti Pembayaran</p>
                      <p className="text-sm text-slate-500">
                        {detailData.paymentProof ? "File tersedia" : "Belum ada bukti"}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      {detailData.paymentProof && (
                        <Button
                          variant="outline"
                          onClick={() => handleDownloadProof(detailData.paymentProof!)}
                        >
                          <Download size={16} />
                          Unduh
                        </Button>
                      )}
                    </div>
                  </div>

                  {detailData.status === "PENDING" && (
                    <>
                      <div className="mt-4">
                        <label className="mb-2 block text-sm font-semibold">
                          Unggah bukti baru
                        </label>
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf"
                          onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                          className="w-full rounded-xl border border-slate-300 px-4 py-2"
                        />
                      </div>
                      <div className="mt-4 flex justify-end">
                        <Button
                          onClick={handleUploadProof}
                          disabled={!proofFile || uploadMutation.isPending}
                        >
                          {uploadMutation.isPending ? (
                            <>
                              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                              Mengunggah...
                            </>
                          ) : (
                            "Upload Bukti"
                          )}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <EmptyState
                title="Transaksi tidak ditemukan"
                description="Data transaksi tidak tersedia."
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
