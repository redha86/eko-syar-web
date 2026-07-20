import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams } from "react-router-dom";
import { getStudentCertificateByIdRequest, verifyStudentCertificateRequest } from "@/api/certificate.api";
// import { Button } from "@/components/ui";

import { CertificateHero } from "@/components/certificate/preview/CertificateHero";
import { CertificateInfo } from "@/components/certificate/preview/CertificateInfo";
import { CertificateAction } from "@/components/certificate/preview/CertificateAction";
import { CertificateVerification } from "@/components/certificate/preview/CertificateVerification";

export default function CertificateDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin/");
  const backPath = isAdminRoute ? "/admin/certificates" : "/certificates";
  const sharePathBase = isAdminRoute ? "/admin/certificates" : "/certificates";
  const certificateQuery = useQuery({
    queryKey: ["student-certificate", id],
    queryFn: () => getStudentCertificateByIdRequest(id as string),
    enabled: Boolean(id),
  });
  const verificationQuery = useQuery({
    queryKey: ["certificate-verification", certificateQuery.data?.certificateNumber],
    queryFn: () => verifyStudentCertificateRequest(certificateQuery.data?.certificateNumber as string),
    enabled: Boolean(certificateQuery.data?.certificateNumber),
  });

  if (certificateQuery.isLoading) {
    return <div className="rounded-3xl bg-white p-10 text-center text-slate-500 shadow-sm">Memuat detail sertifikat...</div>;
  }

  if (certificateQuery.error || !certificateQuery.data) {
    return <div className="rounded-3xl bg-white p-10 text-center text-slate-500 shadow-sm">Sertifikat tidak ditemukan.</div>;
  }

  const certificate = certificateQuery.data;
  // const previewUrl = certificate.fileUrl
  //   ? `${(import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace(/\/api\/v[12]\/?$/, "")}${certificate.fileUrl}`
  //   : null;

  return (
    <div className="space-y-8">

        <CertificateHero
            certificate={certificate}
        />

        <CertificateInfo
            certificate={certificate}
        />

        <CertificateVerification
          certificate={certificate}
          verification={verificationQuery.data}
        />

        <CertificateAction certificate={certificate} backPath={backPath} sharePathBase={sharePathBase} />

    </div>
);
}