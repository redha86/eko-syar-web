import { Bell, Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ProfileDropdown } from "@/components/profile/dropdown/ProfileDropdown";
import { pageTitles } from "@/config/pageTitles";
import { ChevronDown } from "lucide-react";
import { getStudentProfileRequest } from "@/api/profile.api";
import { getStudentUnreadNotificationCountRequest } from "@/api/notification.api";

interface TopbarProps {
  onMenuClick: () => void;
  onLogout: () => void;
}

export function Topbar({
  onMenuClick,
  onLogout,
}: TopbarProps) {
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] =
    useState(false);
  const profileQuery = useQuery({ queryKey: ["student-profile"], queryFn: getStudentProfileRequest });
  const unreadCountQuery = useQuery({ queryKey: ["student-notification-unread-count"], queryFn: getStudentUnreadNotificationCountRequest });
  const title =
    pageTitles[location.pathname] ?? "Dashboard";
  const profile = profileQuery.data;
  const initials = profile?.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "?";
  const avatarUrl = profile?.avatar
    ? `${(import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace(/\/api\/v[12]\/?$/, "")}${profile.avatar}`
    : null;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 hover:bg-slate-100 md:hidden"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-lg font-semibold md:text-xl">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/notifications" className="relative rounded-lg p-2 hover:bg-slate-100" aria-label="Notifikasi">
          <Bell size={20} />

          {(unreadCountQuery.data?.unreadCount ?? 0) > 0 && <span className="absolute right-1 top-1 min-w-4 rounded-full border-2 border-white bg-red-500 px-1 text-center text-[10px] leading-4 text-white">{unreadCountQuery.data?.unreadCount}</span>}
        </Link>

        <div className="relative">
  <button
    onClick={() => setDropdownOpen((prev) => !prev)}
    className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-slate-100"
  >
    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#7d1c27] font-bold text-white">
      {avatarUrl ? <img src={avatarUrl} alt="Avatar profil" className="h-full w-full object-cover" /> : initials}
    </div>

    <div className="hidden text-left md:block">
      <h4 className="text-sm font-semibold">
        {profile?.name || "Mahasiswa"}
      </h4>

      <p className="text-xs text-slate-500">
        Mahasiswa
      </p>
    </div>

    <ChevronDown
      size={18}
      className={`transition ${
        dropdownOpen ? "rotate-180" : ""
      }`}
    />
  </button>

  <ProfileDropdown
    open={dropdownOpen}
    onClose={() => setDropdownOpen(false)}
    onLogout={onLogout}
  />
</div>
      </div>
    </header>
  );
}