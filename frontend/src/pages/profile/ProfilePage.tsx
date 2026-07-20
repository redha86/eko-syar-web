import {
  BookOpen,
  FileCheck,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getStudentDashboardRequest } from "@/api/dashboard.api";

import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { StudentInfoCard } from "@/components/profile/StudentInfoCard";
import { StatisticCard } from "@/components/profile/StatisticCard";
import { LearningProgress } from "@/components/profile/LearningProgress";
import { ActivePackageCard } from "@/components/profile/ActivePackageCard";
import { PurchaseHistory } from "@/components/profile/PurchaseHistory";
import { AccountSettings } from "@/components/profile/AccountSettings";

export default function ProfilePage() {
  const dashboardQuery = useQuery({ queryKey: ["student-dashboard"], queryFn: getStudentDashboardRequest });
  const stats = dashboardQuery.data?.stats;
  const profile = dashboardQuery.data?.profile;

  return (
    <div className="space-y-8">
      <ProfileHeader />

      <StudentInfoCard />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <StatisticCard
          title="Total Modul"
          value={dashboardQuery.isLoading ? "-" : String(stats?.totalModules ?? 0)}
          icon={BookOpen}
          color="bg-[#7d1c27]"
        />

        <StatisticCard
          title="Quiz Lulus"
          value={dashboardQuery.isLoading ? "-" : String(stats?.passedQuizzesCount ?? 0)}
          icon={FileCheck}
          color="bg-green-600"
        />
      </div>

      <LearningProgress
        progress={profile?.progress ?? 0}
        completedQuizzes={stats?.completedQuizzesCount ?? 0}
        totalQuizzes={stats?.totalQuizzes ?? 0}
      />

      <div className="grid gap-8 xl:grid-cols-3">
        <div>
          <ActivePackageCard />
        </div>

        <div className="xl:col-span-2">
          <PurchaseHistory />
        </div>
      </div>

      <AccountSettings />
      
    </div>
  );
}