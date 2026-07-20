import { useEffect, useState } from "react";
import { X, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { cn } from "@/lib/utils";
import { adminMenu } from "@/config/adminMenu";
import { Button } from "@/components/ui";

import { AdminLogo } from "./AdminLogo";
import { AdminNavItem } from "./AdminNavItem";
import { useAuthStore } from "@/store/auth.store";
import { logout } from "@/services/auth.service";

interface Props {
    open: boolean;
    onClose: () => void;
}

export function AdminSidebar({
    open,
    onClose,
}: Props) {
    const navigate = useNavigate();
    const { refreshToken, logout: logoutStore } = useAuthStore();
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleLogoutClick = () => {
        setShowLogoutModal(true);
    };

    const handleConfirmLogout = async () => {
        try {
            if (refreshToken) {
                await logout(refreshToken);
            }
        } finally {
            logoutStore();
        setShowLogoutModal(false);
        navigate("/login", { replace: true });
        }
    };

    const handleCancelLogout = () => {
        setShowLogoutModal(false);
    };

    useEffect(() => {

        const handleResize = () => {

            if (window.innerWidth >= 768) {

                onClose();

            }

        };

        window.addEventListener(
            "resize",
            handleResize
        );

        return () =>
            window.removeEventListener(
                "resize",
                handleResize
            );

    }, [onClose]);

    return (
        <>
            {open && (

                <div
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/40 md:hidden"
                />

            )}

            <aside
                className={cn(
                    "fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white transition-all duration-300",

                    open
                        ? "translate-x-0"
                        : "-translate-x-full",

                    "md:translate-x-0"
                )}
            >

                <div className="flex items-center justify-between border-b border-slate-200 p-6">

                    <AdminLogo />

                    <button
                        onClick={onClose}
                        className="md:hidden"
                    >
                        <X size={22}/>
                    </button>

                </div>

                <nav className="flex-1 space-y-2 p-4">

                    {adminMenu.map(item=>(
                        <AdminNavItem
                            key={item.path}
                            item={item}
                            onNavigate={onClose}
                        />
                    ))}

                </nav>

                <div className="border-t border-slate-200 p-4 space-y-2">

                    <button
                        onClick={handleLogoutClick}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-600 hover:bg-red-50 transition-all font-semibold"
                    >
                        <LogOut size={20} />
                        <span>Keluar</span>
                    </button>

                    <p className="text-center text-xs text-slate-500">

                        © 2026 Admin LMS

                    </p>

                </div>

            </aside>

            {/* CUSTOM LOGOUT MODAL */}
            {showLogoutModal && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex flex-col items-center text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600 mb-4">
                                <LogOut size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800">Konfirmasi Keluar</h3>
                            <p className="mt-2 text-slate-500">
                                Apakah Anda yakin ingin keluar dari panel admin LMS Ekonomi Syariah UISI?
                            </p>
                        </div>
                        <div className="mt-6 flex gap-3">
                            <Button
                                variant="outline"
                                onClick={handleCancelLogout}
                                className="flex-1"
                            >
                                Batal
                            </Button>
                            <Button
                                onClick={handleConfirmLogout}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                            >
                                Keluar
                            </Button>
                        </div>
                    </div>
                </div>
            )}

        </>
    );

}