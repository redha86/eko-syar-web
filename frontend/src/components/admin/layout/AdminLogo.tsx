import LogoEkoSyar from "@/assets/logoEko.png";

export function AdminLogo() {
    return (
        <div className="flex items-center gap-3">

            <div className="h-12 w-12 overflow-hidden rounded-xl bg-[#7d1c27]">

                <img src={LogoEkoSyar} alt="Eko Syar LMS" className="h-full w-full object-cover" />

            </div>

            <div>

                <h1 className="font-bold">
                    EKO SYAR LMS
                </h1>

                <p className="text-xs text-slate-500">
                    Admin Panel
                </p>

            </div>

        </div>
    );
}