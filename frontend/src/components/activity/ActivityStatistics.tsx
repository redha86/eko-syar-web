import {
  BookOpen,
  ClipboardList,
  Star,
  Flame,
} from "lucide-react";

import type { StudentActivityLog } from "@/api/activity.api";

import { StatisticCard } from "./StatisticCard";

export function ActivityStatistics({ activities }: { activities: StudentActivityLog[] }) {
  const startedQuizzes = activities.filter((activity) => activity.action === "QUIZ_STARTED").length;
  const submittedQuizzes = activities.filter((activity) => activity.action === "QUIZ_SUBMITTED").length;
  const packageActivities = activities.filter((activity) => activity.entity === "Package").length;
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      <StatisticCard
        title="Kuis Dimulai"
        value={startedQuizzes}
        icon={BookOpen}
        color="bg-blue-100 text-[#7d1c27]"
      />

      <StatisticCard
        title="Kuis Diselesaikan"
        value={submittedQuizzes}
        icon={ClipboardList}
        color="bg-orange-100 text-orange-600"
      />

      <StatisticCard
        title="Aktivasi Paket"
        value={packageActivities}
        icon={Star}
        color="bg-yellow-100 text-yellow-600"
      />

      <StatisticCard
        title="Total Aktivitas"
        value={activities.length}
        icon={Flame}
        color="bg-red-100 text-red-600"
      />
    </div>
  );
}