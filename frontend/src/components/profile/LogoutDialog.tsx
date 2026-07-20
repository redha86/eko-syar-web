import { Button } from "@/components/ui";
import {
  LogOut,
  X,
} from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export function LogoutDialog({
  open,
  onClose,
  onLogout,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <div className="flex justify-center">
          <div className="rounded-full bg-red-100 p-4">
            <LogOut
              size={36}
              className="text-red-600"
            />
          </div>
        </div>

        <h2 className="mt-6 text-center text-2xl font-bold">
          Keluar dari Akun?
        </h2>

        <p className="mt-3 text-center text-slate-500">
          Kamu harus login kembali untuk mengakses LMS.
        </p>

        <div className="mt-8 flex gap-4">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
          >
            <X size={18} />
            Batal
          </Button>

          <Button
            className="flex-1"
            onClick={onLogout}
          >
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}