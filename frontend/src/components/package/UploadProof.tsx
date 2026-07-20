import { useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui";
interface Props {
  onSubmit: (file: File) => void;
  isSubmitting?: boolean;
}

export function UploadProof({
  onSubmit,
  isSubmitting = false,
}: Props) {
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <Upload className="text-[#7d1c27]" />

        <h2 className="text-xl font-bold">
          Upload Bukti Pembayaran
        </h2>
      </div>

      <label className="flex h-48 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 hover:border-blue-500">
        <Upload size={40} />

        <p className="mt-4">
          Klik untuk upload bukti pembayaran
        </p>

        <p className="text-sm text-slate-500">
          JPG PNG PDF
        </p>

        <input
          hidden
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
        />
      </label>

      {file && <p className="mt-3 text-sm text-slate-600">{file.name}</p>}

      <Button
  className="mt-6 w-full"
  disabled={!file || isSubmitting}
  onClick={() => file && onSubmit(file)}
>
  {isSubmitting ? "Mengirim..." : "Kirim Bukti Pembayaran"}
</Button>
    </div>
  );
}