import { Award, BookOpen, Package, Users } from "lucide-react";

import { QuickActionCard } from "./QuickActionCard";

const quickActions = [
    { title: "Tambah Modul", icon: BookOpen, color: "blue", path: "/admin/modules" },
    { title: "Tambah Mahasiswa", icon: Users, color: "green", path: "/admin/students" },
    { title: "Kelola Paket", icon: Package, color: "orange", path: "/admin/packages" },
    { title: "Generate Sertifikat", icon: Award, color: "purple", path: "/admin/certificates" },
];

export function QuickActionSection() {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-6">

                <h2 className="text-2xl font-bold">

                    Quick Action

                </h2>

                <p className="text-slate-500">

                    Akses cepat ke fitur yang paling sering digunakan.

                </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {quickActions.map((item) => (

                    <QuickActionCard
                        key={item.title}
                        {...item}
                    />

                ))}

            </div>

        </div>
    );
}