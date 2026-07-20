import { ShieldCheck } from "lucide-react";

export function AdminWelcomeCard() {
    return (
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#7d1c27] via-[#4D141C] to-[#381015] p-8 text-white shadow-lg">

            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                <div>

                    <h2 className="text-3xl font-bold">

                        Selamat Datang, Administrator 👋

                    </h2>

                    <p className="mt-3 max-w-2xl text-blue-100">

                        Kelola seluruh aktivitas pembelajaran, mahasiswa,
                        paket belajar, sertifikat, serta transaksi
                        EKO SYAR LMS dari satu dashboard.

                    </p>

                </div>

                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20">

                    <ShieldCheck size={50} />

                </div>

            </div>

        </div>
    );
}