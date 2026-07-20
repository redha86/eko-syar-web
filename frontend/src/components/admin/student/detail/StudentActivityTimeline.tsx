import {
  LogIn,
  BookOpen,
  ClipboardCheck,
  Award,
} from "lucide-react";

const timeline = [
  {
    id: 1,
    title: "Login ke LMS",
    date: "Hari ini • 08:32 WIB",
    icon: LogIn,
    color: "bg-blue-100 text-[#7d1c27]",
  },
  {
    id: 2,
    title: "Menyelesaikan Modul 4",
    date: "Kemarin",
    icon: BookOpen,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 3,
    title: "Lulus Quiz Bab 3",
    date: "2 Hari yang lalu",
    icon: ClipboardCheck,
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 4,
    title: "Mendapat Sertifikat Fundamental",
    date: "5 Hari yang lalu",
    icon: Award,
    color: "bg-yellow-100 text-yellow-600",
  },
];

export function StudentActivityTimeline() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-6">

        <h2 className="text-lg font-bold">
          Activity Timeline
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Riwayat aktivitas mahasiswa.
        </p>

      </div>

      <div className="relative">

        {timeline.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="relative flex gap-4 pb-8 last:pb-0"
            >
              {index !== timeline.length - 1 && (
                <div className="absolute left-6 top-12 h-full w-0.5 bg-slate-200" />
              )}

              <div
                className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.color}`}
              >
                <Icon size={20} />
              </div>

              <div className="flex-1">

                <h3 className="font-semibold text-slate-800">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {item.date}
                </p>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}