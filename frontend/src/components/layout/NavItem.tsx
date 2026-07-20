import { NavLink } from "react-router-dom";

import { cn } from "@/lib/utils";
import type { SidebarMenu } from "@/types/navigation";

interface NavItemProps {
  item: SidebarMenu;
  onNavigate?: () => void;
}

export function NavItem({
  item,
  onNavigate,
}: NavItemProps) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",

          isActive
            ? "bg-[#7d1c27] text-white shadow"
            : "text-slate-600 hover:bg-slate-100 hover:text-[#7d1c27]"
        )
      }
    >
      <Icon
        size={20}
        className="shrink-0"
      />

      <span>{item.title}</span>
    </NavLink>
  );
}