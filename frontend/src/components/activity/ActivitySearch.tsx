import { Search } from "lucide-react";

interface Props {
  value: string;

  onChange: (value: string) => void;
}

export function ActivitySearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        type="text"
        placeholder="Cari aktivitas..."
        className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-[#7d1c27] focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}