import { useQuery } from "@tanstack/react-query";
import { Download, FileText, Video } from "lucide-react";
import { useParams } from "react-router-dom";
import { getStudentModuleByIdRequest } from "@/api/module.api";
import { PPTHeader } from "@/components/ppt/PPTHeader";

const getAssetUrl = (path: string) =>
  path.startsWith("http")
    ? path
    : `${import.meta.env.VITE_API_URL?.replace("/api/v1", "") || "http://localhost:3000"}${path}`;

export default function PPTViewerPage() {
  const { id } = useParams<{ id: string }>();
  const { data: module, isLoading, error } = useQuery({
    queryKey: ["student-module", id],
    queryFn: () => getStudentModuleByIdRequest(id as string),
    enabled: Boolean(id),
  });

  if (isLoading) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (error || !module) {
    return <div className="py-12 text-center text-slate-500">Materi pembelajaran tidak dapat dimuat.</div>;
  }

  const materialPath = module.pdf ?? module.attachments[0]?.filePath;
  const materialUrl = materialPath ? getAssetUrl(materialPath) : null;

  return (
    <div className="space-y-8">
      <PPTHeader
        title={module.title}
        meeting={`Pertemuan ${module.orderNumber}`}
        moduleId={module.id}
      />

      {module.video && <div className="overflow-hidden rounded-2xl border border-slate-200 bg-black"><video className="w-full" controls src={getAssetUrl(module.video)}><track kind="captions" /></video></div>}

      {materialUrl ? (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
          <iframe title={`Materi ${module.title}`} src={materialUrl} className="h-[70vh] w-full rounded-lg border-0" />
          <a href={materialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#7d1c27] px-5 py-3 font-semibold text-white"><Download size={18} />Unduh materi</a>
        </div>
      ) : module.video ? null : (
        <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center"><FileText size={40} className="text-slate-400" /><p className="mt-4 text-slate-500">Materi PDF atau PPT belum tersedia untuk modul ini.</p></div>
      )}

      {module.video && <div className="flex items-center gap-2 text-sm text-slate-500"><Video size={16} />Video pembelajaran tersedia.</div>}
    </div>
  );
}