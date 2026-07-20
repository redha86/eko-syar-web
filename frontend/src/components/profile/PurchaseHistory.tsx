import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "@/api/transaction.api";

import { PurchaseHistoryRow } from "./PurchaseHistoryRow";

export function PurchaseHistory() {
  const transactionsQuery = useQuery({
    queryKey: ["student-transactions"],
    queryFn: () => getTransactions({ page: 1, limit: 10, sort: "createdAt", order: "desc" }),
  });
  const purchaseHistory = (transactionsQuery.data?.items ?? []).map((item) => ({
    id: item.id,
    date: new Date(item.createdAt).toLocaleDateString("id-ID"),
    package: item.package?.name || "-",
    amount: Number(item.amount),
    status: item.status,
  }));

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold">
        Riwayat Pembelian
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="pb-4">
                Tanggal
              </th>

              <th>
                Paket
              </th>

              <th>
                Nominal
              </th>

              <th>
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {transactionsQuery.isLoading ? <tr><td colSpan={4} className="py-6 text-center text-slate-500">Memuat riwayat pembelian...</td></tr> : transactionsQuery.error ? <tr><td colSpan={4} className="py-6 text-center text-slate-500">Riwayat pembelian tidak dapat dimuat.</td></tr> : purchaseHistory.length === 0 ? <tr><td colSpan={4} className="py-6 text-center text-slate-500">Belum ada riwayat pembelian.</td></tr> : purchaseHistory.map((item) => (
              <PurchaseHistoryRow
                key={item.id}
                date={item.date}
                packageName={item.package}
                amount={item.amount}
                status={item.status}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}