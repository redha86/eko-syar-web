import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui";

interface Props {
  open: boolean;
  onClose: () => void;
  status?: string;
}

export function PaymentSuccessDialog({
  open,
  onClose,
  status,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <div className="flex flex-col items-center">
          <CheckCircle2
            size={72}
            className="text-green-600"
          />

          <h2 className="mt-5 text-2xl font-bold text-center">
            Bukti Pembayaran Berhasil Dikirim
          </h2>

          <p className="mt-3 text-center text-slate-500">
            Bukti pembayaran telah diterima dan menunggu verifikasi admin.
          </p>

          <div className="mt-8 w-full rounded-xl bg-yellow-50 p-4 text-sm text-yellow-700">
            Status pembayaran:
            <span className="font-bold">
              {" "}{status || "PENDING"}
            </span>
          </div>

          <Button
            className="mt-8 w-full"
            onClick={onClose}
          >
            Kembali ke Paket
          </Button>
        </div>
      </div>
    </div>
  );
}