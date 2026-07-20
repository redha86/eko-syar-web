interface Props {
  status: "Selesai" | "Dimulai" | "Tercatat";
}

export function ActivityStatusBadge({
  status,
}: Props) {
  const styles =
    status === "Selesai"
      ? "bg-green-100 text-green-700"
      : status === "Dimulai"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-slate-100 text-slate-700";

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles}`}
    >
      {status}
    </span>
  );
}