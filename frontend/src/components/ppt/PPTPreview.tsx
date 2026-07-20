import { FileText } from "lucide-react";

interface Props {
  current: number;
}

export function PPTPreview({
  current,
}: Props) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10">
      <div className="flex flex-col items-center justify-center py-24">
        <div className="rounded-full bg-blue-100 p-6 text-[#7d1c27]">
          <FileText size={48} />
        </div>

        <h2 className="mt-6 text-xl font-semibold">
          Preview PPT
        </h2>

        <p className="mt-2 text-slate-500">
          Slide {current}
        </p>

        <div className="mt-8 rounded-lg bg-slate-100 px-5 py-3 text-slate-600">
          Placeholder Viewer
        </div>
      </div>
    </div>
  );
}