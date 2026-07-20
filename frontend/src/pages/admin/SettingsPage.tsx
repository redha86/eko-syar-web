import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Save, Settings2 } from "lucide-react";
import { Button } from "@/components/ui";
import { getSettingsRequest, updateSettingsRequest } from "@/api/settings.api";

export default function SettingsPage() {
  const [appName, setAppName] = useState("");
  const [appVersion, setAppVersion] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const settingsQuery = useQuery({ queryKey: ["settings"], queryFn: getSettingsRequest });
  const updateMutation = useMutation({
    mutationFn: updateSettingsRequest,
    onSuccess: (settings) => {
      queryClient.setQueryData(["settings"], settings);
      setSuccess("Pengaturan berhasil diperbarui.");
    },
  });

  useEffect(() => {
    if (!settingsQuery.data) return;
    const values = Object.fromEntries(settingsQuery.data.map((item) => [item.settingKey, item.settingValue]));
    setAppName(values.APP_NAME || "");
    setAppVersion(values.APP_VERSION || "");
  }, [settingsQuery.data]);

  const handleSave = async () => {
    if (!appName.trim() || !appVersion.trim()) {
      setError("Nama aplikasi dan versi aplikasi wajib diisi.");
      return;
    }
    setError(null);
    setSuccess(null);
    try {
      await updateMutation.mutateAsync({ appName: appName.trim(), appVersion: appVersion.trim() });
    } catch (err: unknown) {
      const requestError = err as { response?: { data?: { message?: string } } };
      setError(requestError.response?.data?.message || "Gagal memperbarui pengaturan.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Pengaturan</h1>
        <p className="text-slate-500">Kelola konfigurasi aplikasi yang tersedia pada sistem.</p>
      </div>

      <div className="max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <Settings2 className="text-[#7d1c27]" />
          <div>
            <h2 className="text-xl font-bold text-slate-800">Konfigurasi Aplikasi</h2>
            <p className="text-sm text-slate-500">Dikelola oleh administrator.</p>
          </div>
        </div>
        {settingsQuery.isLoading ? <p className="text-slate-500">Memuat pengaturan...</p> : <div className="space-y-5">
          <div>
            <label className="mb-1 block text-sm font-semibold">Nama Aplikasi</label>
            <input value={appName} onChange={(event) => setAppName(event.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold">Versi Aplikasi</label>
            <input value={appVersion} onChange={(event) => setAppVersion(event.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
          </div>
          {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          {success && <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{success}</div>}
          {settingsQuery.isError && !error ? <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">Gagal memuat pengaturan.</div> : null}
          <Button onClick={handleSave} disabled={updateMutation.isPending} className="flex items-center gap-2"><Save size={18} />{updateMutation.isPending ? "Menyimpan..." : "Simpan Pengaturan"}</Button>
        </div>}
      </div>
    </div>
  );
}
