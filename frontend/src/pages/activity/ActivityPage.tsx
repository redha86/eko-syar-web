import { useQuery } from "@tanstack/react-query";
import { getStudentActivitiesRequest } from "@/api/activity.api";
import { ActivityHeader } from "@/components/activity/ActivityHeader";
import { ActivitySearch } from "@/components/activity/ActivitySearch";
import { ActivityFilter } from "@/components/activity/ActivityFilter";
import { ActivityTimeline } from "@/components/activity/ActivityTimeline";
import { EmptyState } from "@/components/common/EmptyState";
import { ActivityStatistics } from "@/components/activity/ActivityStatistics";

import { useActivityFilter } from "@/hooks/useActivityFilter";

export default function ActivityPage() {
  const activitiesQuery = useQuery({ queryKey: ["student-activities"], queryFn: () => getStudentActivitiesRequest({ page: 1, limit: 100 }) });
  const {
    search,
    setSearch,

    filter,
    setFilter,

    filteredActivities,
  } = useActivityFilter(activitiesQuery.data?.items ?? []);

  if (activitiesQuery.isLoading) {
    return <div className="flex h-96 items-center justify-center"><div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  if (activitiesQuery.error) {
    return <div className="py-12 text-center text-slate-500">Riwayat aktivitas tidak dapat dimuat.</div>;
  }

  return (
    <div className="space-y-6">
      <ActivityHeader />

      <ActivitySearch
    value={search}
    onChange={setSearch}
/>

<ActivityFilter
    value={filter}
    onChange={setFilter}
/>

<ActivityStatistics activities={activitiesQuery.data?.items ?? []} />

      {filteredActivities.length > 0 ? (
        <ActivityTimeline
          activities={filteredActivities}
        />
      ) : (
        <EmptyState
          title="Aktivitas Tidak Ditemukan"
          description="Coba gunakan kata kunci lain atau ubah filter."
        />
      )}
    </div>
  );
}