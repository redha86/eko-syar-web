import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui";
import { getTransactions } from "@/api/transaction.api";
import { Link } from "react-router-dom";

import {
  Calendar,
  BookOpen,
  BadgeCheck,
} from "lucide-react";

export function ActivePackageCard() {
  const transactionsQuery = useQuery({
    queryKey: ["student-transactions", "approved"],
    queryFn: () => getTransactions({ status: "APPROVED", page: 1, limit: 1 }),
  });
  const activePackage = transactionsQuery.data?.items[0]?.package;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Paket Aktif
        </h2>

        <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
          {activePackage ? "Aktif" : "Tidak Ada"}
        </span>
      </div>

      <h3 className="text-3xl font-bold text-blue-700">
        {transactionsQuery.isLoading ? "Memuat..." : activePackage?.name || "Belum memiliki paket"}
      </h3>

      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-3">
          <Calendar
            size={18}
            className="text-[#7d1c27]"
          />

          <span>{activePackage ? "Paket pembelajaran sedang aktif" : "Pilih paket untuk mulai belajar"}</span>
        </div>

        <div className="flex items-center gap-3">
          <BadgeCheck
            size={18}
            className="text-green-600"
          />

          <span>{activePackage ? "Paket masih aktif" : "Tidak ada paket aktif"}</span>
        </div>

        <div className="flex items-center gap-3">
          <BookOpen
            size={18}
            className="text-[#7d1c27]"
          />

          <span>Progress tersedia di dashboard pembelajaran</span>
        </div>
      </div>

      <Link to="/modules" className="mt-8 block"><Button className="w-full">Lanjut Belajar</Button></Link>
    </div>
  );
}