import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface Props {
  title: string;
  meeting: string;
  moduleId: string;
}

export function PPTHeader({
  title,
  meeting,
  moduleId,
}: Props) {
  return (
    <div className="space-y-3">
      <Link
        to={`/modules/${moduleId}`}
        className="inline-flex items-center gap-2 text-[#7d1c27] hover:underline"
      >
        <ArrowLeft size={18} />

        Kembali
      </Link>

      <p className="text-slate-500">
        {meeting}
      </p>

      <h1 className="text-3xl font-bold">
        {title}
      </h1>
    </div>
  );
}