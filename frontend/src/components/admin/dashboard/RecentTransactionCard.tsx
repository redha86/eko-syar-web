interface TransactionItem {
  id?: string | number;
  student?: {
    user?: {
      name?: string;
    };
  };
  package?: {
    name?: string;
  };
  invoiceNumber?: string;
  amount?: number | string;
  status?: string;
}

interface Props {
  transactions: TransactionItem[];
}

export function RecentTransactionCard({ transactions }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold">Transaksi Terbaru</h2>
        <p className="text-sm text-slate-500">Belum ada transaksi terbaru.</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold">Transaksi Terbaru</h2>

      <div className="space-y-4">
        {transactions.map((item, index) => {
          const studentName = typeof item.student?.user?.name === "string" ? item.student.user.name : "Mahasiswa";
          const packageName = typeof item.package?.name === "string" ? item.package.name : "Paket";
          const invoiceNumber = typeof item.invoiceNumber === "string" ? item.invoiceNumber : "-";
          const amount = Number(item.amount ?? 0);
          const status = typeof item.status === "string" ? item.status : "PENDING";

          return (
            <div key={typeof item.id === "string" || typeof item.id === "number" ? item.id : index} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
              <div>
                <h3 className="font-semibold">{studentName}</h3>
                <p className="text-sm text-slate-500">{packageName} - {invoiceNumber}</p>
              </div>

              <div className="text-right">
                <h4 className="font-bold">Rp {amount.toLocaleString()}</h4>
                <span className={`text-sm font-semibold ${status === "APPROVED" ? "text-green-600" : status === "REJECTED" ? "text-red-600" : "text-yellow-600"}`}>
                  {status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}