import { Button } from "@/components/ui";
import type { LucideIcon } from "lucide-react";

interface SettingItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function SettingItem({
  icon: Icon,
  title,
  description,
  action,
}: SettingItemProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-5 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4">
        <div className="rounded-xl bg-blue-100 p-3">
          <Icon
            className="text-[#7d1c27]"
            size={20}
          />
        </div>

        <div>
          <h3 className="font-semibold">
            {title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        </div>
      </div>

      {action ?? (
        <Button variant="outline">
          Kelola
        </Button>
      )}
    </div>
  );
}