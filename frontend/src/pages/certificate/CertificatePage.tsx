import { useQuery } from "@tanstack/react-query";
import { CertificateHeader } from "@/components/certificate/CertificateHeader";
import { CertificateGrid } from "@/components/certificate/CertificateGrid";
import { getStudentCertificatesRequest } from "@/api/certificate.api";

export default function CertificatePage() {
  const certificatesQuery = useQuery({
    queryKey: ["student-certificates"],
    queryFn: () => getStudentCertificatesRequest({ page: 1, limit: 100 }),
  });

  return (
    <div className="space-y-8">
      <CertificateHeader />
      {certificatesQuery.error && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">Gagal memuat sertifikat Anda.</div>}
      <CertificateGrid certificates={certificatesQuery.data?.items ?? []} loading={certificatesQuery.isLoading} />
    </div>
  );
}