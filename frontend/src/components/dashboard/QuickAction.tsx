import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface QuickActionProps {
  title: string;
  description: string;
  href: string;
}

export function QuickAction({
  title,
  description,
  href,
}: QuickActionProps) {
  return (
    <Link
      to={href}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <h3 className="font-semibold text-slate-800">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>

      <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#7d1c27]">
        Buka
        <ArrowRight size={16} />
      </div>
    </Link>
  );
}