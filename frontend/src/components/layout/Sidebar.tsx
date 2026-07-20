import { useEffect } from "react";
import { X } from "lucide-react";

import { Logo } from "./Logo";
import { NavItem } from "./NavItem";

import { cn } from "@/lib/utils";
import type { SidebarMenu } from "@/types/navigation";

interface SidebarProps {
    menu: SidebarMenu[];

    open: boolean;

    onClose: () => void;

    onLogout: () => void;
}

export function Sidebar({
  menu,
  open,
  onClose,
  onLogout,
}: SidebarProps) {
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        onClose();
      }
    };

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener("resize", handleResize);
  }, [onClose]);

  return (
    <>
      {/* Overlay Mobile */}

      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      <aside
  className={cn(
    "fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white transition-all duration-300 ease-in-out",

    open ? "translate-x-0" : "-translate-x-full",

    "md:translate-x-0"
  )}
>
        <div className="flex items-center justify-between border-b border-slate-200 p-6">
          <Logo />

          <button
            onClick={onClose}
            className="md:hidden"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 p-4">
          {menu.map((item) => (
            <NavItem
              key={item.path}
              item={item}
              onNavigate={onClose}
            />
          ))}
        </nav>

        <div className="border-t border-slate-200 p-4">

    <button
        onClick={onLogout}
        className="mb-4 flex w-full items-center justify-center rounded-xl bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
    >
        Logout
    </button>

    <p className="text-center text-xs text-slate-500">
        © 2026 EKO SYAR LMS
    </p>

</div>
      </aside>
    </>
  );
}