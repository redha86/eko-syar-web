import { Button } from "@/components/ui";
import type { StudentCertificate } from "@/api/certificate.api";
import { Calendar, Award, BadgeCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Props {
  item: StudentCertificate;
}

export function CertificateCard({ item }: Props) {
  const navigate = useNavigate();

  const title = item.module.title;
  const issueDate = new Date(item.generatedAt).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-blue-100 p-3"><Award className="text-blue-700" /></div>
        <div>
          <h2 className="font-bold text-slate-800">{title}</h2>
          <p className="text-sm text-slate-500">{item.certificateNumber}</p>
        </div>
      </div>
      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-3"><Calendar size={18} className="text-[#7d1c27]" /><span>{issueDate}</span></div>
        <div className="flex items-center gap-3"><Award size={18} className="text-yellow-500" /><span>Sertifikat Digital</span></div>
        <div className="flex items-center gap-3"><BadgeCheck size={18} className="text-green-600" /><span>Sertifikat Digital</span></div>
      </div>
      <Button className="mt-6 w-full" onClick={() => navigate(`/certificates/${item.id}`)}>Lihat Sertifikat</Button>
    </div>
  );
}