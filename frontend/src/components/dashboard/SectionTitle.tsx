interface Props {
  title: string;
  subtitle?: string;
}

export function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold text-slate-800">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-1 text-sm text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}