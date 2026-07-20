import {
  ClipboardCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const quizzes = [
  {
    id: 1,
    title: "Quiz Pengantar Ekonomi Syariah",
    score: 92,
    date: "12 Juli 2026",
    status: "Lulus",
  },
  {
    id: 2,
    title: "Quiz Akad dan Transaksi",
    score: 85,
    date: "15 Juli 2026",
    status: "Lulus",
  },
  {
    id: 3,
    title: "Quiz Perbankan Syariah",
    score: 58,
    date: "17 Juli 2026",
    status: "Remedial",
  },
];

export function StudentQuizHistory() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-indigo-100 p-3">

          <ClipboardCheck
            size={22}
            className="text-indigo-600"
          />

        </div>

        <div>

          <h2 className="text-lg font-bold">
            Quiz History
          </h2>

          <p className="text-sm text-slate-500">
            Riwayat pengerjaan quiz mahasiswa.
          </p>

        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead>

            <tr className="border-b border-slate-200 text-left text-sm text-slate-600">

              <th className="py-3">
                Quiz
              </th>

              <th className="py-3">
                Nilai
              </th>

              <th className="py-3">
                Tanggal
              </th>

              <th className="py-3 text-center">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {quizzes.map((quiz) => (

              <tr
                key={quiz.id}
                className="border-b border-slate-100 hover:bg-slate-50"
              >

                <td className="py-4 font-medium">
                  {quiz.title}
                </td>

                <td className="py-4">

                  <span className="font-semibold text-[#7d1c27]">
                    {quiz.score}
                  </span>

                </td>

                <td className="py-4 text-slate-500">
                  {quiz.date}
                </td>

                <td className="py-4">

                  <div className="flex justify-center">

                    {quiz.status === "Lulus" ? (
                      <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">

                        <CheckCircle2 size={16} />

                        Lulus

                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700">

                        <XCircle size={16} />

                        Remedial

                      </span>
                    )}

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}