import {
    LayoutDashboard,
    Users,
    BookOpen,
    ClipboardList,
    Package,
    CreditCard,
    ScrollText,
    Settings,
    Trophy,
    Landmark,
} from "lucide-react";


import type { SidebarMenu } from "@/types/navigation";

export const adminMenu: SidebarMenu[] = [
    {
        title: "Dashboard",
        path: "/admin",
        icon: LayoutDashboard,
    },

    {
        title: "Mahasiswa",
        path: "/admin/students",
        icon: Users,
    },

    {
        title: "Modul",
        path: "/admin/modules",
        icon: BookOpen,
    },

    {
        title: "Quiz",
        path: "/admin/quizzes",
        icon: ClipboardList,
    },

    {
        title: "Paket",
        path: "/admin/packages",
        icon: Package,
    },

    {
        title: "Transaksi",
        path: "/admin/transactions",
        icon: CreditCard,
    },

    {
        title: "Sertifikat",
        path: "/admin/certificates",
        icon: ScrollText,
    },

    {
        title: "Leaderboard",
        path: "/admin/leaderboard",
        icon: Trophy,
    },

    {
        title: "Payment Settings",
        path: "/admin/payment-settings",
        icon: Landmark,
    },

    {
        title: "Pengaturan",
        path: "/admin/settings",
        icon: Settings,
    },
];