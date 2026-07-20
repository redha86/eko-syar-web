import { useMemo, useState } from "react";

interface Props {
  analytics?: {
    monthlyRegistrations?: Array<{ month: string; value: number }>;
    monthlyPurchases?: Array<{ month: string; value: number }>;
  } | null;
}

export function AdminChartCard({ analytics }: Props) {
  const [type, setType] = useState<"registrations" | "purchases">("registrations");

  const chartData = useMemo(() => {
    const rawData = type === "registrations"
      ? analytics?.monthlyRegistrations ?? []
      : analytics?.monthlyPurchases ?? [];

    if (rawData.length === 0) {
      return [
        { day: "Tidak ada data", value: 0, label: "Belum ada data" },
      ];
    }

    const maxVal = Math.max(...rawData.map((item) => item.value), 1);
    return rawData.map((item) => ({
      day: item.month,
      value: Math.max(8, Math.round((item.value / maxVal) * 100)),
      label: type === "registrations" ? `${item.value} siswa` : `Rp ${Number(item.value).toLocaleString()}`,
    }));
  }, [analytics, type]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Learning Analytics</h2>
          <p className="mt-1 text-sm text-slate-500">Aktivitas pendaftaran dan transaksi selama 6 bulan terakhir</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={type}
            onChange={(event) => setType(event.target.value as "registrations" | "purchases")}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-[#7d1c27]"
          >
            <option value="registrations">Registrasi Mahasiswa</option>
            <option value="purchases">Pembelian Paket</option>
          </select>
        </div>
      </div>

      <div className="mt-8 flex h-72 items-end justify-between gap-3 border-b border-slate-100 pb-2">
        {chartData.map((item, index) => (
          <div key={`${item.day}-${index}`} className="group relative flex flex-1 flex-col items-center h-full justify-end">
            <div className="absolute -top-8 scale-0 rounded-lg bg-slate-800 px-2 py-1 text-xs font-bold text-white transition-all group-hover:scale-100 z-10 whitespace-nowrap">
              {item.label}
            </div>
            <div
              style={{ height: `${item.value}%` }}
              className="w-full rounded-t-xl bg-gradient-to-t from-[#7d1c27] to-[#381015] transition-all duration-300 hover:from-blue-600 hover:to-blue-400 shadow-sm"
            />
          </div>
        ))}
      </div>

      <div className="mt-3 flex justify-between gap-3 text-center text-sm font-semibold text-slate-500">
        {chartData.map((item, index) => (
          <div key={`${item.day}-${index}`} className="flex-1 text-xs truncate">
            {item.day}
          </div>
        ))}
      </div>
    </div>
  );
}