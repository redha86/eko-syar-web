import type { ActivityFilterType } from "@/hooks/useActivityFilter";

interface Props {
  value: ActivityFilterType;

  onChange: (value: ActivityFilterType) => void;
}

export function ActivityFilter({
  value,
  onChange,
}: Props) {
  const items = [
    {
      label: "Semua",
      value: "all",
    },
    {
      label: "Pembelajaran",
      value: "learning",
    },
    {
      label: "Transaksi",
      value: "transaction",
    },
  ] as const;

  return (
    <div className="flex gap-3">
      {items.map((item) => (
        <button
          key={item.value}
          onClick={() =>
            onChange(item.value)
          }
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            value === item.value
              ? "bg-[#7d1c27] text-white"
              : "border border-slate-300 bg-white hover:bg-slate-100"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}