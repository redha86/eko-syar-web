import {
  Clock3,
  Flame,
  CalendarDays,
  Target,
  Trophy,
} from "lucide-react";

const stats = [
  {
    title: "Jam Belajar",
    value: "72 Jam",
    icon: Clock3,
    color: "bg-blue-100 text-[#7d1c27]",
  },
  {
    title: "Learning Streak",
    value: "16 Hari",
    icon: Flame,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Hari Aktif",
    value: "42 Hari",
    icon: CalendarDays,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Completion Rate",
    value: "82%",
    icon: Target,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Average Quiz",
    value: "88",
    icon: Trophy,
    color: "bg-yellow-100 text-yellow-600",
  },
];

export function StudentLearningAnalytics() {
  const progress = 82;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-8">

        <h2 className="text-lg font-bold">
          Learning Analytics
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Statistik keseluruhan aktivitas belajar mahasiswa.
        </p>

      </div>

      <div className="mb-10 flex justify-center">

        <div className="relative flex h-44 w-44 items-center justify-center">

          <svg
            className="-rotate-90"
            width="180"
            height="180"
          >
            <circle
              cx="90"
              cy="90"
              r="72"
              stroke="#E2E8F0"
              strokeWidth="12"
              fill="none"
            />

            <circle
              cx="90"
              cy="90"
              r="72"
              stroke="#2563EB"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={452}
              strokeDashoffset={
                452 -
                (452 * progress) / 100
              }
            />
          </svg>

          <div className="absolute text-center">

            <h3 className="text-4xl font-bold text-[#7d1c27]">
              {progress}%
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Completion
            </p>

          </div>

        </div>

      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

        {stats.map((item) => {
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