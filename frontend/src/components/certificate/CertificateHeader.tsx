import { ScrollText } from "lucide-react";

export function CertificateHeader() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#7d1c27] to-[#4D141C] p-8 text-white shadow-sm">

      <div className="flex items-center gap-4">

        <div className="rounded-2xl bg-white/20 p-3">
          <ScrollText size={30} />
        </div>

        <div>
          <h1 className="text-3xl font-bold">
            Sertifikat Saya
          </h1>

          <p className="mt-2 text-blue-100">
            Semua sertifikat yang telah berhasil Anda peroleh selama mengikuti pembelajaran.
          </p>
        </div>

      </div>

    </div>
  );
}