import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, CheckCheck, ChevronLeft, ChevronRight, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui";
import {
  deleteStudentNotificationRequest,
  getStudentNotificationsRequest,
  markAllStudentNotificationsAsReadRequest,
  markStudentNotificationAsReadRequest,
} from "@/api/notification.api";

export default function NotificationPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const limit = 10;
  const queryClient = useQueryClient();
  const notificationsQuery = useQuery({
    queryKey: ["student-notifications", page, search, filter],
    queryFn: () => getStudentNotificationsRequest({
      page,
      limit,
      search: search.trim() || undefined,
      isRead: filter ? filter === "read" : undefined,
    }),
  });
  const markReadMutation = useMutation({ mutationFn: markStudentNotificationAsReadRequest });
  const markAllMutation = useMutation({ mutationFn: markAllStudentNotificationsAsReadRequest });
  const deleteMutation = useMutation({ mutationFn: deleteStudentNotificationRequest });
  const actionLoading = markReadMutation.isPending || markAllMutation.isPending || deleteMutation.isPending;
  const notifications = notificationsQuery.data?.items ?? [];
  const total = notificationsQuery.data?.meta.total ?? 0;
  const totalPages = notificationsQuery.data?.meta.totalPages ?? 1;

  const refreshNotifications = () => queryClient.invalidateQueries({ queryKey: ["student-notifications"] });

  const handleRead = async (id: string) => {
    try {
      setSuccess(null);
      await markReadMutation.mutateAsync(id);
      setSuccess("Notifikasi ditandai sudah dibaca.");
      await refreshNotifications();
    } catch {
      setError("Gagal memperbarui notifikasi.");
    } finally {
    }
  };

  const handleReadAll = async () => {
    try {
      setSuccess(null);
      await markAllMutation.mutateAsync();
      setSuccess("Semua notifikasi ditandai sudah dibaca.");
      await refreshNotifications();
    } catch {
      setError("Gagal memperbarui notifikasi.");
    } finally {
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setSuccess(null);
      await deleteMutation.mutateAsync(id);
      setSuccess("Notifikasi berhasil dihapus.");
      await refreshNotifications();
    } catch {
      setError("Gagal menghapus notifikasi.");
    } finally {
    }
  };

  const pageNumbers = useMemo(() => Array.from({ length: totalPages }, (_, index) => index + 1), [totalPages]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Notifikasi</h1>
          <p className="text-slate-500">Pantau pembaruan akun dan aktivitas pembelajaran Anda.</p>
        </div>
        <Button variant="outline" onClick={handleReadAll} disabled={actionLoading} className="gap-2"><CheckCheck size={18} />Tandai Semua Dibaca</Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari notifikasi..." className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500" />
        </div>
        <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500">
          <option value="">Semua Status</option>
          <option value="unread">Belum Dibaca</option>
          <option value="read">Sudah Dibaca</option>
        </select>
      </div>

      {(error || notificationsQuery.error) && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error || "Gagal memuat notifikasi."}</div>}
      {success && <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{success}</div>}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {notificationsQuery.isLoading ? <div className="p-10 text-center text-slate-500">Memuat notifikasi...</div> : notifications.length === 0 ? (
          <div className="p-10 text-center text-slate-500"><Bell size={36} className="mx-auto mb-3 text-slate-300" />Tidak ada notifikasi untuk ditampilkan.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {notifications.map((notification) => (
              <div key={notification.id} className={`flex gap-4 p-5 ${notification.isRead ? "bg-white" : "bg-blue-50/60"}`}>
                <div className="mt-1"><Bell size={20} className={notification.isRead ? "text-slate-400" : "text-blue-600"} /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="font-semibold text-slate-800">{notification.title}</h2>
                    <span className="text-xs text-slate-500">{new Date(notification.createdAt).toLocaleString("id-ID")}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{notification.message}</p>
                  <p className="mt-2 text-xs font-semibold text-slate-500">{notification.type}</p>
                </div>
                <div className="flex items-start gap-1">
                  {!notification.isRead && <button onClick={() => handleRead(notification.id)} disabled={actionLoading} className="rounded-lg p-2 text-blue-600 hover:bg-blue-100" title="Tandai dibaca"><CheckCheck size={17} /></button>}
                  <button onClick={() => handleDelete(notification.id)} disabled={actionLoading} className="rounded-lg p-2 text-red-600 hover:bg-red-50" title="Hapus"><Trash2 size={17} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
        {!notificationsQuery.isLoading && notifications.length > 0 && <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>Menampilkan {notifications.length} dari {total} notifikasi</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page === 1}><ChevronLeft size={16} />Sebelumnya</Button>
            <div className="flex gap-1">{pageNumbers.map((item) => <button key={item} onClick={() => setPage(item)} className={`h-9 w-9 rounded-lg border text-sm ${page === item ? "border-blue-500 bg-blue-500 text-white" : "border-slate-200"}`}>{item}</button>)}</div>
            <Button variant="outline" onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={page === totalPages}>Berikutnya<ChevronRight size={16} /></Button>
          </div>
        </div>}
      </div>
    </div>
  );
}