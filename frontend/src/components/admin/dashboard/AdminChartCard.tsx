import { useMemo, useState } from "react";

interface Props {
  analytics?: {
    monthlyRegistrations?: Array<{ month: string; value: number }>;
    monthlyPurchases?: Array<{ month: string; value: number }>;
  } | null;
}

export function AdminChartCard({ analytics }: Props) {
  const [type, setType] = useState<"registrations" | "purchases">(
    "registrations"
  );

  const chartData = useMemo(() => {
    const rawData =
      type === "registrations"
        ? analytics?.monthlyRegistrations ?? []
        : analytics?.monthlyPurchases ?? [];

    if (rawData.length === 0) {
      return [
        {
          day: "Tidak ada data",
          value: 0,
          actualValue: 0,
          label: "Belum ada data",
        },
      ];
    }

    const maxVal = Math.max(...rawData.map((item) => item.value), 1);

    return rawData.map((item) => ({
      day: item.month,
      value: Math.max(8, Math.round((item.value / maxVal) * 100)),
      actualValue: item.value,
      label:
        type === "registrations"
          ? `${item.value} siswa`
          : `Rp ${Number(item.value).toLocaleString()}`,
    }));
  }, [analytics, type]);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Learning Analytics
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Aktivitas pendaftaran dan transaksi selama 6 bulan terakhir
          </p>
        </div>

        <select
          value={type}
          onChange={(event) =>
            setType(event.target.value as "registrations" | "purchases")
          }
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-[#7d1c27]"
        >
          <option value="registrations">
            Registrasi Mahasiswa
          </option>

          <option value="purchases">
            Pembelian Paket
          </option>
        </select>
      </div>

      {/* ============================= */}
      {/* Desktop Chart */}
      {/* ============================= */}

      <div className="hidden md:block">
        <div className="mt-8 flex h-72 items-end justify-between gap-3 border-b border-slate-100 pb-2">
          {chartData.map((item, index) => (
            <div
              key={`${item.day}-${index}`}
              className="group relative flex h-full flex-1 flex-col items-center justify-end"
            >
              <div className="absolute -top-8 scale-0 rounded-lg bg-slate-800 px-2 py-1 text-xs font-bold text-white transition-all group-hover:scale-100 z-10 whitespace-nowrap">
                {item.label}
              </div>

              <div
                style={{
                  height: `${item.value}%`,
                }}
                className="w-full rounded-t-xl bg-gradient-to-t from-[#7d1c27] to-[#381015] transition-all duration-300 hover:opacity-90 shadow-sm"
              />
            </div>
          ))}
        </div>

        <div className="mt-3 flex justify-between gap-3 text-center text-sm font-semibold text-slate-500">
          {chartData.map((item, index) => (
            <div
              key={`${item.day}-${index}`}
              className="flex-1 text-xs truncate"
            >
              {item.day}
            </div>
          ))}
        </div>
      </div>

      {/* ============================= */}
      {/* Mobile */}
      {/* ============================= */}

      <div className="mt-6 space-y-5 md:hidden">
        {chartData.map((item, index) => (
          <div key={`${item.day}-${index}`}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">
                {item.day}
              </span>

              <span className="text-sm font-bold text-[#7d1c27]">
                {item.label}
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-200">
              <div
                style={{
                  width: `${item.value}%`,
                }}
                className="h-full rounded-full bg-gradient-to-r from-[#7d1c27] to-[#381015] transition-all duration-500"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}