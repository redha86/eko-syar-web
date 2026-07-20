import { Trophy } from "lucide-react";
import { Link } from "react-router-dom";

interface LeaderboardItem {
  id: number;
  name: string;
  point: number;
}

interface Props {
  leaderboard: LeaderboardItem[];
}

const rankStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return {
        badge: "🥇",
        color: "text-yellow-500",
      };

    case 2:
      return {
        badge: "🥈",
        color: "text-slate-400",
      };

    case 3:
      return {
        badge: "🥉",
        color: "text-orange-500",
      };

    default:
      return {
        badge: `#${rank}`,
        color: "text-slate-500",
      };
  }
};

export function LeaderboardCard({
  leaderboard,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-yellow-100 p-3 text-yellow-600">
          <Trophy size={24} />
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            Leaderboard
          </h3>

          <p className="text-sm text-slate-500">
            Peringkat mahasiswa minggu ini
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {leaderboard.map((item, index) => {
          const rank = rankStyle(index + 1);

          return (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 p-4 hover:bg-slate-50 transition"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-10 text-center text-lg font-bold ${rank.color}`}
                >
                  {rank.badge}
                </span>

                <span className="font-medium">
                  {item.name}
                </span>
              </div>

              <span className="font-semibold text-[#7d1c27]">
                {item.point} Poin
              </span>
            </div>
          );
        })}
      </div>

      <Link
        to="/leaderboard"
        className="mt-6 inline-flex w-full justify-center rounded-xl bg-[#7d1c27] py-3 font-medium text-white transition hover:bg-[#4D141C]"
      >
        Lihat Semua Ranking
      </Link>
    </div>
  );
}