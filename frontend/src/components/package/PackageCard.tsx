import type { StudentPackage } from "@/api/package.api";
import { Button } from "@/components/ui";
import { useNavigate } from "react-router-dom";
import {
  Check,
} from "lucide-react";

interface Props {
  item: StudentPackage;
  isCurrent?: boolean;
}

export function PackageCard({
  item,
  isCurrent = false,
}: Props) {
  const navigate = useNavigate();
  const price = Number(item.price);

  return (
    <div
      className="relative rounded-3xl border-2 border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
    >
      {isCurrent && <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-green-500 px-5 py-1 text-xs font-bold text-white">PAKET SAYA</div>}

      <h2 className="text-2xl font-bold">
        {item.name}
      </h2>

      <div className="mt-4">
        <span className="text-5xl font-bold">
          Rp {price.toLocaleString("id-ID")}
        </span>

        <span className="text-slate-500">
          / {item.durationDays} hari
        </span>
      </div>

      <p className="mt-4 text-slate-500">
        {item.description}
      </p>

      <div className="my-8 h-px bg-slate-200" />

      <div className="space-y-3">
        {item.modules.map(({ module }) => (
          <div
            key={module.id}
            className="flex items-center gap-3"
          >
            <Check size={18} className="text-green-600" />

            <span>{module.title}</span>
          </div>
        ))}
      </div>

      <Button
    className="mt-8 w-full"
    onClick={() => navigate(`/packages/${item.id}`)}
>
    Lihat Detail
</Button>
    </div>
  );
}