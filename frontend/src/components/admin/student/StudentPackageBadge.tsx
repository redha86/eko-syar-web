interface Props {
  packageName: string;
}

export function StudentPackageBadge({
  packageName,
}: Props) {
  let color =
    "bg-slate-100 text-slate-700";

  if (packageName === "Premium") {
    color =
      "bg-yellow-100 text-yellow-700";
  }

  if (packageName === "Ultimate") {
    color =
      "bg-purple-100 text-purple-700";
  }

  if (packageName === "Gratis") {
    color =
      "bg-slate-100 text-slate-700";
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${color}`}
    >
      {packageName}
    </span>
  );
}