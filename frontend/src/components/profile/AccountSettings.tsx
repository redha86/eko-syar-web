import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Lock } from "lucide-react";

import { Button } from "@/components/ui";
import { SettingItem } from "./SettingItem";
import { changeStudentProfilePasswordRequest } from "@/api/profile.api";

export function AccountSettings() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const changePasswordMutation = useMutation({ mutationFn: changeStudentProfilePasswordRequest });

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      setError("Semua field password wajib diisi.");
      return;
    }
    try {
      setSaving(true);
      setError(null);
      setSuccess(null);
      await changePasswordMutation.mutateAsync({ oldPassword, newPassword, confirmPassword });
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setOpen(false);
      setSuccess("Password berhasil diperbarui.");
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal memperbarui password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-2xl font-bold">
        Pengaturan Akun
      </h2>

      <div className="space-y-5">
        <SettingItem
          icon={Lock}
          title="Ubah Password"
          description="Perbarui password akun LMS."
          action={
            <Button onClick={() => { setOpen((value) => !value); setError(null); }}>
              Ubah
            </Button>
          }
        />
      </div>

      {open && <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div>
          <label className="mb-1 block text-sm font-semibold">Password Saat Ini</label>
          <input type="password" value={oldPassword} onChange={(event) => setOldPassword(event.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold">Password Baru</label>
          <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-semibold">Konfirmasi Password Baru</label>
          <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
        </div>
        {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        <Button onClick={handleChangePassword} disabled={saving}>{saving ? "Memperbarui..." : "Simpan Password"}</Button>
      </div>}
      {success && <div className="mt-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{success}</div>}
    </div>
  );
}