import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CreditCard, Save, Upload } from "lucide-react";

import {
  getPaymentSettingsRequest,
  updatePaymentSettingsRequest,
  uploadQrisPaymentSettingsRequest,
} from "@/api/payment-settings.api";
import { Button } from "@/components/ui";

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

export default function PaymentSettingsPage() {
  const queryClient = useQueryClient();
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [qrisFile, setQrisFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const paymentSettingsQuery = useQuery({
    queryKey: ["payment-settings"],
    queryFn: getPaymentSettingsRequest,
  });

  useEffect(() => {
    if (!paymentSettingsQuery.data) {
      setBankName("");
      setAccountNumber("");
      setAccountHolder("");
      return;
    }

    setBankName(paymentSettingsQuery.data.bankName || "");
    setAccountNumber(paymentSettingsQuery.data.accountNumber || "");
    setAccountHolder(paymentSettingsQuery.data.accountHolder || "");
  }, [paymentSettingsQuery.data]);

  const updateMutation = useMutation({
    mutationFn: updatePaymentSettingsRequest,
    onSuccess: (payload) => {
      queryClient.setQueryData(["payment-settings"], payload);
      setSuccess("Pengaturan pembayaran berhasil diperbarui.");
      setError(null);
    },
    onError: (mutationError) => {
      setSuccess(null);
      setError(getBackendErrorMessage(mutationError, "Gagal memperbarui pengaturan pembayaran."));
    },
  });

  const uploadMutation = useMutation({
    mutationFn: uploadQrisPaymentSettingsRequest,
    onSuccess: (payload) => {
      queryClient.setQueryData(["payment-settings"], payload);
      setQrisFile(null);
      setSuccess("QRIS berhasil diunggah.");
      setError(null);
    },
    onError: (mutationError) => {
      setSuccess(null);
      setError(getBackendErrorMessage(mutationError, "Gagal mengunggah QRIS."));
    },
  });

  const qrisPreviewUrl = useMemo(() => {
    if (qrisFile) {
      return URL.createObjectURL(qrisFile);
    }
    if (!paymentSettingsQuery.data?.qrisImage) {
      return null;
    }
    const baseUrl = (import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace(/\/api\/v[12]\/?$/, "");
    return `${baseUrl}${paymentSettingsQuery.data.qrisImage}`;
  }, [paymentSettingsQuery.data?.qrisImage, qrisFile]);

  const isSaving = updateMutation.isPending || uploadMutation.isPending;

  const handleSave = async () => {
    if (!bankName.trim() || !accountNumber.trim() || !accountHolder.trim()) {
      setError("Nama bank, nomor rekening, dan pemilik rekening wajib diisi.");
      setSuccess(null);
      return;
    }

    setError(null);
    setSuccess(null);

    await updateMutation.mutateAsync({
      bankName: bankName.trim(),
      accountNumber: accountNumber.trim(),
      accountHolder: accountHolder.trim(),
    });

    if (qrisFile) {
      await uploadMutation.mutateAsync(qrisFile);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Payment Settings</h1>
        <p className="text-slate-500">Kelola informasi transfer bank dan QRIS untuk checkout mahasiswa.</p>
      </div>

      <div className="max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <CreditCard className="text-[#7d1c27]" />
          <div>
            <h2 className="text-xl font-bold text-slate-800">Konfigurasi Pembayaran</h2>
            <p className="text-sm text-slate-500">Data ini ditampilkan pada halaman checkout mahasiswa.</p>
          </div>
        </div>

        {paymentSettingsQuery.isLoading ? (
          <p className="text-slate-500">Memuat pengaturan pembayaran...</p>
        ) : (
          <div className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-semibold">Bank Name</label>
              <input
                value={bankName}
                onChange={(event) => setBankName(event.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-[#7d1c27]"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold">Account Number</label>
              <input
                value={accountNumber}
                onChange={(event) => setAccountNumber(event.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-[#7d1c27]"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold">Account Holder</label>
              <input
                value={accountHolder}
                onChange={(event) => setAccountHolder(event.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-[#7d1c27]"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-semibold">QRIS Image</label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-slate-300 px-4 py-3 hover:border-[#7d1c27]">
                <Upload size={18} className="text-[#7d1c27]" />
                <span className="text-sm text-slate-700">{qrisFile ? qrisFile.name : "Pilih gambar QRIS (JPG, PNG, WEBP)"}</span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  hidden
                  onChange={(event) => setQrisFile(event.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            {qrisPreviewUrl ? (
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="mb-3 text-sm font-semibold text-slate-700">Preview QRIS</p>
                <img src={qrisPreviewUrl} alt="Preview QRIS" className="max-h-72 w-auto rounded-xl border border-slate-200" />
              </div>
            ) : (
              <p className="text-sm text-slate-500">QRIS belum tersedia.</p>
            )}

            {paymentSettingsQuery.isError && !error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                Gagal memuat pengaturan pembayaran.
              </div>
            ) : null}
            {error ? <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
            {success ? <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{success}</div> : null}

            <Button onClick={() => void handleSave()} disabled={isSaving} className="flex items-center gap-2">
              <Save size={18} />
              {isSaving ? "Menyimpan..." : "Simpan Pengaturan Pembayaran"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
