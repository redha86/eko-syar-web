import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";

import { getStudentPackageByIdRequest } from "@/api/package.api";

import { Button } from "@/components/ui";

import { PackageDetailHero } from "@/components/package/PackageDetailHero";
import { BenefitList } from "@/components/package/BenefitList";
import { ArrowLeft } from "lucide-react";

export default function PackageDetailPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const packageQuery = useQuery({
    queryKey: ["student-package", id],
    queryFn: () => getStudentPackageByIdRequest(id as string),
    enabled: Boolean(id),
  });

  if (packageQuery.isLoading) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (packageQuery.error || !packageQuery.data) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
        <h2 className="text-2xl font-bold">
          Paket tidak ditemukan
        </h2>
      </div>
    );
  }

  const item = packageQuery.data;

  return (
    <div className="space-y-8">
        <Link
        to="/packages"
        className="inline-flex items-center gap-2 text-[#7d1c27] hover:underline"
      >
        <ArrowLeft size={18} />
        Kembali ke Daftar Paket
      </Link>
      <PackageDetailHero item={item} />

      <BenefitList item={item} />

      <div className="rounded-3xl bg-blue-700 p-10 text-center text-white">
        <h2 className="text-3xl font-bold">
          Siap Mulai Belajar?
        </h2>

        <p className="mt-4 text-blue-100">
          Paket ini akan langsung aktif setelah pembayaran diverifikasi admin.
        </p>

        <Button
          className="mt-8  text-black-700"
          onClick={() =>
            navigate(`/packages/${item.id}/checkout`)
          }
        >
          Lanjut ke Pembayaran
        </Button>
      </div>
    </div>
  );
}