import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Trophy,
} from "lucide-react";

const summary = [
  {
    title: "Total Modul",
    value: 24,
    icon: BookOpen,
    color:
      "bg-blue-100 text-[#7d1c27]",
  },
  {
    title: "Modul Selesai",
    value: 18,
    icon: CheckCircle2,
    color:
      "bg-green-100 text-green-600",
  },
  {
    title: "Quiz Selesai",
    value: 12,
    icon: ClipboardCheck,
    color:
      "bg-orange-100 text-orange-600",
  },
  {
    title: "Rata-rata Nilai",
    value: 88,
    suffix: "%",
    icon: Trophy,
    color:
      "bg-yellow-100 text-yellow-600",
  },
];

export function StudentLearningSummary() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-6">

        <h2 className="text-lg font-bold text-slate-800">
          Learning Summary
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Ringkasan aktivitas belajar mahasiswa.
        </p>

      </div>

      <div className="grid grid-cols-2 gap-4">

        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 p-5 transition hover:shadow-md"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon size={22} />
              </div>

              <h3 className="text-2xl font-bold">
                {item.value}
                {item.suffix ?? ""}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {item.title}
              </p>
            </div>
          );
        })}

      </div>
    </div>
  );
}