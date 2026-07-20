import type { StudentCertificate } from "@/api/certificate.api";
import { Award } from "lucide-react";

interface Props {
    certificate: StudentCertificate;
}

export function CertificateHero({
    certificate,
}: Props) {
    const studentName = certificate.student.user.name;
    const moduleName = certificate.module.title;
    const certNumber = certificate.certificateNumber;

    return (
        <div
  className="
    relative
    overflow-hidden
    rounded-3xl
    border-[12px]
    border-yellow-200
    bg-gradient-to-br
    from-yellow-50
    via-white
    to-yellow-100
    shadow-xl

    print:border-0
    print:rounded-none
    print:shadow-none
  "
>

            <div className="absolute left-4 top-4 h-10 w-10 rounded-tl-3xl border-l-4 border-t-4 border-yellow-400"></div>

            <div className="absolute right-4 top-4 h-10 w-10 rounded-tr-3xl border-r-4 border-t-4 border-yellow-400"></div>

            <div className="absolute bottom-4 left-4 h-10 w-10 rounded-bl-3xl border-b-4 border-l-4 border-yellow-400"></div>

            <div className="absolute bottom-4 right-4 h-10 w-10 rounded-br-3xl border-b-4 border-r-4 border-yellow-400"></div>

            <div className="border-b border-yellow-200 bg-gradient-to-r from-yellow-500 to-amber-500 p-6 text-center text-white">

                <Award
                    size={50}
                    className="mx-auto mb-4"
                />

                <h2 className="text-3xl font-bold">
                    CERTIFICATE OF COMPLETION
                </h2>

                <p className="mt-2">
                    Universitas Internasional Semen Indonesia
                </p>

            </div>

            <div className="relative overflow-hidden p-8 text-center">

                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

<h1 className="rotate-[-30deg] text-[90px] font-black text-yellow-100 opacity-30 md:text-[170px]">

EKO SYAR LMS

</h1>

</div>

                <p className="text-slate-500">
                    Diberikan kepada
                </p>

                <h1 className="mt-3 text-3xl md:text-5xl font-bold text-blue-700">
                    {studentName}
                </h1>

                <p className="mt-8 text-slate-600">
                    Telah berhasil menyelesaikan pembelajaran
                </p>

                <div className="mt-10 grid gap-6 border-t border-yellow-200 pt-8 md:grid-cols-2">

                    <div>

                        <p className="text-sm text-slate-500">
                            Tanda Tangan Digital
                        </p>

                        <h2
                            className="mt-3 text-2xl italic text-blue-700"
                            style={{
                                fontFamily: "cursive",
                            }}
                        >
                            Program Studi Ekonomi Syariah
                        </h2>

                        <p className="text-sm text-slate-500">
                            Penerbit Sertifikat
                        </p>

                    </div>

                    <div>

                        <p className="text-sm text-slate-500">
                            Nomor Sertifikat
                        </p>

                        <h2 className="mt-3 font-bold">
                            {certNumber}
                        </h2>

                    </div>

                </div>

                <h2 className="mt-3 text-xl font-semibold md:text-3xl">
                    {moduleName}
                </h2>

            </div>

        </div>

    );
}