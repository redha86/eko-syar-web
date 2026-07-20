interface Props {
  semester: string;
  onSemesterChange: (value: string) => void;
  packageType: string;
  onPackageChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  packages?: any[];
}

export function StudentFilter({
  semester,
  onSemesterChange,
  packageType,
  onPackageChange,
  status,
  onStatusChange,
  packages,
}: Props) {
  return (
    <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">

      <select
        value={semester}
        onChange={(e) => onSemesterChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
      >
        <option value="">Semua Semester</option>
        <option value="1">Semester 1</option>
        <option value="2">Semester 2</option>
        <option value="3">Semester 3</option>
        <option value="4">Semester 4</option>
        <option value="5">Semester 5</option>
        <option value="6">Semester 6</option>
        <option value="7">Semester 7</option>
        <option value="8">Semester 8</option>
      </select>

      <select
        value={packageType}
        onChange={(e) => onPackageChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
      >
        <option value="">Semua Paket</option>
        {packages && packages.length > 0 ? (
          packages.map((pkg) => (
            <option key={pkg.id} value={pkg.id}>
              {pkg.name}
            </option>
          ))
        ) : (
          <>
            <option value="Gratis">Gratis</option>
            <option value="Premium">Premium</option>
            <option value="Ultimate">Ultimate</option>
          </>
        )}
      </select>

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
      >
        <option value="">Semua Status</option>
        <option value="Aktif">Aktif</option>
        <option value="Nonaktif">Nonaktif</option>
        <option value="Lulus">Lulus</option>
      </select>

    </div>
  );
}