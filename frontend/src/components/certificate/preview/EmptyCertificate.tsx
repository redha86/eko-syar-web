import { ScrollText } from "lucide-react";

export function EmptyCertificate() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">

      <ScrollText
        size={70}
        className="mx-auto text-slate-300"
      />

      <h2 className="mt-6 text-2xl font-bold">
        Belum Ada Sertifikat
      </h2>

      <p className="mt-3 text-slate-500">
        Selesaikan modul dan lulus kuis untuk mendapatkan sertifikat digital.
      </p>

    </div>
  );
}