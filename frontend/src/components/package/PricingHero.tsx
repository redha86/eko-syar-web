import { GraduationCap } from "lucide-react";

export function PricingHero() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#7d1c27] to-[#4D141C] p-10 text-white">
      <div className="flex items-center gap-4">
        <div className="rounded-2xl bg-white/20 p-4">
          <GraduationCap size={36} />
        </div>

        <div>
          <h1 className="text-4xl font-bold">
            Paket Belajar
          </h1>

          <p className="mt-2 text-blue-100">
            Pilih paket belajar yang sesuai kebutuhanmu.
            Semua materi dibuat khusus untuk mahasiswa
            Ekonomi Syariah UISI.
          </p>
        </div>
      </div>
    </div>
  );
}