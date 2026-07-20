import { useQuery } from "@tanstack/react-query";
import { getStudentPackagesRequest } from "@/api/package.api";
import { getTransactions } from "@/api/transaction.api";

import { PricingHero } from "@/components/package/PricingHero";
import { PackageCard } from "@/components/package/PackageCard";

export default function PackagePage() {
  const packagesQuery = useQuery({ queryKey: ["student-packages"], queryFn: getStudentPackagesRequest });
  const transactionsQuery = useQuery({ queryKey: ["student-transactions", "approved"], queryFn: () => getTransactions({ status: "APPROVED", page: 1, limit: 100 }) });

  if (packagesQuery.isLoading || transactionsQuery.isLoading) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (packagesQuery.error || transactionsQuery.error) {
    return <div className="py-12 text-center text-slate-500">Daftar paket tidak dapat dimuat.</div>;
  }

  const activePackageId = transactionsQuery.data?.items[0]?.packageId;

  return (
    <div className="space-y-10">
      <PricingHero />

      <div className="grid gap-8 lg:grid-cols-3">
        {(packagesQuery.data?.items ?? []).map((item) => (
          <PackageCard
            key={item.id}
            item={item}
            isCurrent={item.id === activePackageId}
          />
        ))}
      </div>
    </div>
  );
}