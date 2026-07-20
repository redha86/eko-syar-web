import type { CertificateVerificationResult, StudentCertificate } from "@/api/certificate.api";
import { BadgeCheck, ShieldCheck } from "lucide-react";

interface Props {
    certificate: StudentCertificate;
    verification?: CertificateVerificationResult;
}

export function CertificateVerification({ certificate, verification }: Props) {
    const isValid = verification?.verificationStatus === "VALID";

    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">

                <ShieldCheck className="text-green-600" />
                <h2 className="text-xl font-bold">Verifikasi Sertifikat</h2>

            </div>

            <div className="grid gap-6 lg:grid-cols-3">

                <div className="space-y-4 lg:col-span-3">

                    <div>
                        <p className="text-sm text-slate-500">Certificate Number</p>
                        <h3 className="font-semibold">{certificate.certificateNumber}</h3>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Status</p>
                        <div className={`inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold ${isValid ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-700"}`}>
                            <BadgeCheck size={18} />
                            {verification?.verificationStatus || "Memverifikasi"}
                        </div>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Diterbitkan Oleh</p>
                        <h3 className="font-semibold">{verification?.studentName || certificate.student.user.name}</h3>
                        <p className="text-slate-500">{verification?.moduleTitle || certificate.module.title}{verification?.packageName ? ` • ${verification.packageName}` : ""}</p>
                    </div>

                </div>

            </div>

        </div>
    );
}