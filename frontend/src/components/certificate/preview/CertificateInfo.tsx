import type { StudentCertificate } from "@/api/certificate.api";

interface Props {
  certificate: StudentCertificate;
}

export function CertificateInfo({
  certificate,
}: Props) {
  const issueDate = new Date(certificate.generatedAt).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <div className="grid gap-5 md:grid-cols-3">

      <div className="rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

        <p className="text-slate-500">Modul</p>
        <h2 className="mt-3 text-2xl font-bold text-blue-700">{certificate.module.title}</h2>

      </div>

      <div className="rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

        <p className="text-slate-500">Tanggal Terbit</p>
        <h2 className="mt-3 font-bold">{issueDate}</h2>

      </div>

      <div className="rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

        <p className="text-slate-500">Nomor Sertifikat</p>
        <h2 className="mt-3 font-bold">{certificate.certificateNumber}</h2>

      </div>

    </div>
  );
}