import { useEffect, useState } from "react";
import { Award, Eye, Download, Calendar } from "lucide-react";
import { Button } from "@/components/ui";
import { getCertificatesRequest, downloadCertificateRequest } from "@/api/certificate.api";
import { useNavigate } from "react-router-dom";

interface CertificateEntry {
  id: string | number;
  certificateNumber?: string;
  generatedAt?: string;
  module?: { title?: string };
}

export function StudentCertificateList() {
  const [certificates, setCertificates] = useState<CertificateEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    const fetchList = async () => {
      try {
        setLoading(true);
        const response = await getCertificatesRequest({ page: 1, limit: 10 });
        if (active) {
          const items = response.data?.data?.items || response.data?.data || [];
          setCertificates(Array.isArray(items) ? items : []);
        }
      } catch (err) {
        if (active) setCertificates([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchList();
    return () => {
      active = false;
    };
  }, []);

  const handleDownload = async (cert: CertificateEntry) => {
    try {
      const response = await downloadCertificateRequest(cert.id);
      const url = window.URL.createObjectURL(new Blob([response.data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${cert.certificateNumber || "sertifikat"}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-yellow-100 p-3"><Award size={22} className="text-yellow-600" /></div>
        <div>
          <h2 className="text-lg font-bold">Certificate</h2>
          <p className="text-sm text-slate-500">Sertifikat yang telah diperoleh mahasiswa.</p>
        </div>
      </div>
      <div className="space-y-4">
        {loading ? (
          <div className="p-4 text-center text-sm text-slate-500">Memuat sertifikat...</div>
        ) : certificates.length === 0 ? (
          <div className="p-4 text-center text-sm text-slate-500">Belum ada sertifikat.</div>
        ) : (
          certificates.map((certificate: CertificateEntry) => (
            <div key={certificate.id} className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-300 hover:shadow-md">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="font-bold text-slate-800">{certificate.module?.title || "Modul Pembelajaran"}</h3>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-2"><Calendar size={16} />{certificate.generatedAt ? new Date(certificate.generatedAt).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" }) : "-"}</div>
                    <div>Nomor: <span className="ml-1 font-semibold text-[#7d1c27]">{certificate.certificateNumber || "-"}</span></div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="gap-2" onClick={() => navigate(`/certificates/${certificate.id}`)}><Eye size={18} />Preview</Button>
                  <Button className="gap-2" onClick={() => handleDownload(certificate)}><Download size={18} />Download</Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}