import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  onClick?: () => void;
  danger?: boolean;
}

export function ProfileDropdownItem({
  icon: Icon,
  title,
  onClick,
  danger = false,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition
      ${
        danger
          ? "text-red-600 hover:bg-red-50"
          : "text-slate-700 hover:translate-x-1 hover:bg-slate-100"
      }`}
    >
      <Icon size={18} />

      <span>{title}</span>
    </button>
  );
}