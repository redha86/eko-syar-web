import { useMemo, useState } from "react";
import type { StudentActivityLog } from "@/api/activity.api";

export type ActivityFilterType =
  | "all"
  | "learning"
  | "transaction";

export function useActivityFilter(activities: StudentActivityLog[]) {
  const [search, setSearch] = useState("");

  const [filter, setFilter] =
    useState<ActivityFilterType>("all");

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const matchSearch = `${activity.action} ${activity.entity}`.toLowerCase().includes(search.toLowerCase());

      const matchFilter =
        filter === "all"
          ? true
          : filter === "learning"
            ? activity.action.startsWith("QUIZ_")
            : activity.entity === "Transaction" || activity.entity === "Package";

      return matchSearch && matchFilter;
    });
  }, [search, filter]);

  return {
    search,
    setSearch,

    filter,
    setFilter,

    filteredActivities,
  };
}