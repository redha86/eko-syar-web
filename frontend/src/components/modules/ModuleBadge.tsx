interface Props {
  status: "Selesai" | "Dipelajari" | "Belum Dimulai";
}

export function ModuleBadge({
  status,
}: Props) {
  const color = {
    Selesai:
      "bg-green-100 text-green-700",

    Dipelajari:
      "bg-yellow-100 text-yellow-700",

    "Belum Dimulai":
      "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${color[status]}`}
    >
      {status}
    </span>
  );
}