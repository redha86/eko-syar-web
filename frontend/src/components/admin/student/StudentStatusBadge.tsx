interface Props {
  status: string;
}

export function StudentStatusBadge({
  status,
}: Props) {
  const color =
    status === "Aktif"
      ? "bg-green-100 text-green-700"
      : status === "Nonaktif"
      ? "bg-red-100 text-red-700"
      : "bg-blue-100 text-blue-700";

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${color}`}
    >
      {status}
    </span>
  );
}