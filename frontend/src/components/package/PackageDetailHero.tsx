import type { StudentPackage } from "@/api/package.api";


export function PackageDetailHero({
  item,
}: {
  item: StudentPackage;
}) {
  const price = Number(item.price);
  return (
    <div className="rounded-3xl bg-gradient-to-r from-[#7d1c27] to-[#381015] p-10 text-white">
      <h1 className="text-4xl font-bold">
        {item.name}
      </h1>

      <p className="mt-3 text-blue-100">
        {item.description}
      </p>

      <div className="mt-6">
        <span className="text-5xl font-bold">
          Rp {price.toLocaleString("id-ID")}
        </span>

        <span className="text-lg">
          / {item.durationDays} hari
        </span>
      </div>
    </div>
  );
}