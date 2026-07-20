import type { StudentPackage } from "@/api/package.api";

import { CheckCircle2 } from "lucide-react";

export function BenefitList({
  item,
}: {
  item: StudentPackage;
}) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold">
        Benefit Paket
      </h2>
      

      <div className="space-y-4">
        {item.modules.map(({ module }) => (
            <div
              key={module.id}
              className="flex items-center gap-3"
            >
              <CheckCircle2
                className="text-green-600"
              />

              <span>{module.title}</span>
            </div>
          ))}
      </div>
    </div>
  );
}