import { BookOpen } from "lucide-react";

const modules = [
  {
    id: 1,
    title: "Pengantar Ekonomi Syariah",
    progress: 100,
  },
  {
    id: 2,
    title: "Akad dan Transaksi",
    progress: 75,
  },
  {
    id: 3,
    title: "Perbankan Syariah",
    progress: 45,
  },
  {
    id: 4,
    title: "Investasi Syariah",
    progress: 20,
  },
];

export function StudentModuleProgress() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-blue-100 p-3">

          <BookOpen
            size={22}
            className="text-[#7d1c27]"
          />

        </div>

        <div>

          <h2 className="text-lg font-bold">
            Recent Module Progress
          </h2>

          <p className="text-sm text-slate-500">
            Progress penyelesaian setiap modul.
          </p>

        </div>

      </div>

      <div className="space-y-5">

        {modules.map((module) => (

          <div key={module.id}>

            <div className="mb-2 flex items-center justify-between">

              <h3 className="font-medium text-slate-700">
                {module.title}
              </h3>

              <span className="text-sm font-semibold text-[#7d1c27]">
                {module.progress}%
              </span>

            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-200">

              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-700 transition-all duration-700"
                style={{
                  width: `${module.progress}%`,
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}