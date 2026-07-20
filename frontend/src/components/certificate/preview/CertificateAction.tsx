import { Button } from "@/components/ui";
import { Download, ArrowLeft, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { downloadStudentCertificateRequest, type StudentCertificate } from "@/api/certificate.api";

interface Props {
  certificate?: StudentCertificate;
  backPath?: string;
  sharePathBase?: string;
}

export function CertificateAction({
  certificate,
  backPath = "/certificates",
  sharePathBase = "/certificates",
}: Props) {
  const navigate = useNavigate();

  const handleDownload = async () => {
    if (!certificate) return;
    try {
      const file = await downloadStudentCertificateRequest(certificate.id);
      const url = window.URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${certificate.certificateNumber || "certificate"}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
    }
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:justify-between">
      <Button variant="outline" onClick={() => navigate(backPath)} className="gap-2">
        <ArrowLeft size={18} />Kembali
      </Button>
      <div className="flex gap-3">
        <Button variant="outline" className="gap-2" onClick={() => void navigator.clipboard.writeText(`${window.location.origin}${sharePathBase}/${certificate?.id || ""}`)}>
          <Share2 size={18} />Bagikan
        </Button>
        <Button className="gap-2" onClick={handleDownload} disabled={!certificate}>
          <Download size={18} />Download PDF
        </Button>
      </div>
    </div>
  );
}