import {
  BookOpen,
  ClipboardList,
  Home,
  Trophy,
  Box,
  Bell
} from "lucide-react";
import type { SidebarMenu } from "@/types/navigation";
import { ScrollText } from "lucide-react";
export interface MenuItem {
  title: string;
  path: string;
  icon: React.ElementType;
}

export const userMenu: SidebarMenu[] = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: Home,
  },
  {
    title: "Modul Semester",
    path: "/modules",
    icon: BookOpen,
  },
  {
    title: "Aktivitas Belajar",
    path: "/activity",
    icon: ClipboardList,
  },
  {
    title: "Leaderboard",
    path: "/leaderboard",
    icon: Trophy,
  },
  {
    title: "Paket Belajar",
    path: "/packages",
    icon: Box,
  },
  {
    title: "Sertifikat",
    path: "/certificates",
    icon: ScrollText,
},
  {
    title: "Notifikasi",
    path: "/notifications",
    icon: Bell,
  },
];