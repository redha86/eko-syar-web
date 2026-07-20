import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";

import { getStudentPackageByIdRequest } from "@/api/package.api";
import { createTransaction, uploadPaymentProof } from "@/api/transaction.api";
import { getPaymentSettingsRequest } from "@/api/payment-settings.api";

import { CheckoutSummary } from "@/components/package/CheckoutSummary";
import { UploadProof } from "@/components/package/UploadProof";

import { PaymentSuccessDialog } from "@/components/package/PaymentSuccessDialog";
import { ArrowLeft } from "lucide-react";

export default function CheckoutPage() {
  const { id } = useParams();
  const [openSuccess, setOpenSuccess] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<string>();
  const packageQuery = useQuery({ queryKey: ["student-package", id], queryFn: () => getStudentPackageByIdRequest(id as string), enabled: Boolean(id) });
  const paymentSettingsQuery = useQuery({ queryKey: ["payment-settings"], queryFn: getPaymentSettingsRequest });
  const paymentMutation = useMutation({
    mutationFn: async (file: File) => {
      const transaction = await createTransaction({ packageId: id as string });
      return uploadPaymentProof(transaction.id, file);
    },
    onSuccess: (transaction) => {
      setPaymentStatus(transaction.status);
      setOpenSuccess(true);
    },
  });

  if (packageQuery.isLoading) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (packageQuery.error || !packageQuery.data) {
    return <div>Paket tidak ditemukan.</div>;
  }

  const item = packageQuery.data;
  const paymentSettings = paymentSettingsQuery.data;
  const qrisUrl = paymentSettings?.qrisImage
    ? `${(import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace(/\/api\/v[12]\/?$/, "")}${paymentSettings.qrisImage}`
    : null;

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Link
        to="/packages/"
        className="inline-flex items-center gap-2 text-[#7d1c27] hover:underline"
      >
        <ArrowLeft size={18} />
        Kembali ke Daftar Package
      </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold">Metode Pembayaran</h2>

          {paymentSettingsQuery.isLoading ? (
            <p className="mt-3 text-slate-500">Memuat informasi pembayaran...</p>
          ) : paymentSettingsQuery.isError ? (
            <p className="mt-3 text-red-600">Gagal memuat informasi pembayaran.</p>
          ) : !paymentSettings ? (
            <p className="mt-3 text-slate-500">Pengaturan pembayaran belum tersedia.</p>
          ) : (
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">Transfer Bank</p>
                <p className="mt-2 font-semibold text-slate-800">{paymentSettings.bankName}</p>
                <p className="text-slate-700">{paymentSettings.accountNumber}</p>
                <p className="text-slate-700">a.n. {paymentSettings.accountHolder}</p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">QRIS</p>
                {qrisUrl ? (
                  <img src={qrisUrl} alt="QRIS" className="mt-2 max-h-48 w-auto rounded-lg border border-slate-200" />
                ) : (
                  <p className="mt-2 text-slate-500">Gambar QRIS belum tersedia.</p>
                )}
              </div>
            </div>
          )}
        </div>

        <UploadProof onSubmit={(file) => paymentMutation.mutate(file)} isSubmitting={paymentMutation.isPending} />

        {paymentMutation.error && <p className="text-sm text-red-600">{paymentMutation.error instanceof Error ? paymentMutation.error.message : "Bukti pembayaran tidak dapat dikirim."}</p>}

      </div>

      <CheckoutSummary item={item} />

      <PaymentSuccessDialog
        open={openSuccess}
        onClose={() => setOpenSuccess(false)}
        status={paymentStatus}
      />
    </div>
  );
}