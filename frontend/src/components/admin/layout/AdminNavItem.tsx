import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { SidebarMenu } from "@/types/navigation";

interface Props {
    item: SidebarMenu;
    onNavigate?: () => void;
}

export function AdminNavItem({
    item,
    onNavigate,
}: Props) {
    const Icon = item.icon;

    return (
        <NavLink
            to={item.path}
            end={item.path === "/admin"}
            onClick={onNavigate}
            className={({ isActive }) =>
                cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 transition-all",
                    isActive
                        ? "bg-[#7d1c27] text-white shadow-md"
                        : "text-slate-600 hover:bg-slate-100"
                )
            }
        >
            <Icon size={20} />

            <span className="font-medium">
                {item.title}
            </span>
        </NavLink>
    );
}
