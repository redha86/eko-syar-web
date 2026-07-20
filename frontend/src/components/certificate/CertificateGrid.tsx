import { CertificateCard } from "./CertificateCard";
import type { StudentCertificate } from "@/api/certificate.api";
import { EmptyCertificate } from "./preview/EmptyCertificate";

interface Props {
  certificates: StudentCertificate[];
  loading?: boolean;
}

export function CertificateGrid({ certificates, loading = false }: Props) {
  if (loading) {
    return <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-500">Memuat sertifikat...</div>;
  }

  if (!certificates.length) {
    return <EmptyCertificate />;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {certificates.map((item) => (
        <CertificateCard key={item.id} item={item} />
      ))}
    </div>
  );
}