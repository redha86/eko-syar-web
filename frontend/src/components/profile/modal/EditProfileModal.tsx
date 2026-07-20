import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button, Input } from "@/components/ui";
import { updateStudentAvatarRequest, updateStudentProfileRequest, type StudentProfile } from "@/api/profile.api";

interface Props {
  open: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onUpdated: () => Promise<void> | void;
}

export function EditProfileModal({
  open,
  onClose,
  profile,
  onUpdated,
}: Props) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const updateMutation = useMutation({
    mutationFn: async () => {
      await updateStudentProfileRequest(formData);
      if (avatarFile) await updateStudentAvatarRequest(avatarFile);
    },
  });

  useEffect(() => {
    if (open) {
      setFormData({ name: profile.name || "", email: profile.email || "", phone: profile.phone || "" });
      setAvatarFile(null);
      setError(null);
    }
  }, [open, profile]);

  if (!open) return null;

  const handleChange = (
    key: keyof typeof formData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const isValid =
    formData.name.trim() !== "" &&
    formData.email.trim() !== "";

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (file && !["image/jpeg", "image/png"].includes(file.type)) {
      setError("Gunakan file JPG atau PNG untuk avatar.");
      return;
    }
    setAvatarFile(file);
  };

  const handleSave = async () => {
    if (!isValid) return;
    try {
      setSaving(true);
      setError(null);
      await updateMutation.mutateAsync();
      await onUpdated();
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal memperbarui profil.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="flex h-full items-center justify-center p-3 md:p-6">
        <div className="flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

          {/* Header */}
          <div className="border-b border-slate-200 p-5 md:p-8">
            <h2 className="text-2xl font-bold">
              Edit Profile
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Perbarui informasi akun mahasiswa.
            </p>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 md:p-8">

            {/* Avatar */}
            <div className="mb-8 flex flex-col items-center gap-5 md:flex-row">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-700">
                {avatarFile ? <img src={URL.createObjectURL(avatarFile)} alt="Preview avatar" className="h-full w-full rounded-full object-cover" /> : formData.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}
              </div>

              <div className="text-center md:text-left">
                <Button onClick={() => fileInputRef.current?.click()} type="button">
                  Ganti Foto
                </Button>
                <input ref={fileInputRef} type="file" accept="image/jpeg,image/png" className="hidden" onChange={handleAvatarChange} />

                <p className="mt-2 text-xs text-slate-500">
                  JPG / PNG • Maksimal 2 MB
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Nama Lengkap
                </label>

                <Input
                  value={formData.name}
                  placeholder="Nama Lengkap"
                  onChange={(e) =>
                    handleChange("name", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email
                </label>

                <Input
                  value={formData.email}
                  placeholder="Email"
                  onChange={(e) =>
                    handleChange("email", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Nomor HP
                </label>

                <Input
                  value={formData.phone}
                  placeholder="08xxxxxxxxxx"
                  onChange={(e) =>
                    handleChange("phone", e.target.value)
                  }
                />
              </div>

            </div>

            {error && <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 p-5 sm:flex-row sm:justify-end">

            <button
              onClick={onClose}
              className="w-full rounded-xl border border-slate-300 px-5 py-3 font-medium transition hover:bg-slate-100 sm:w-auto"
            >
              Batal
            </button>

            <Button
              disabled={!isValid}
              className="w-full sm:w-auto"
              onClick={handleSave}
            >
              {saving ? "Menyimpan..." : "Simpan Perubahan"}
            </Button>

          </div>

        </div>
      </div>
    </div>
  );
}