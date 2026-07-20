import type { StudentActivityLog } from "@/api/activity.api";
import { ActivityItem as Card } from "./ActivityItem";

interface Props {
  activities: StudentActivityLog[];
}

export function ActivityTimeline({
  activities,
}: Props) {
  const grouped = activities.reduce(
    (acc, activity) => {
      const date = new Date(activity.createdAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      if (!acc[date]) {
        acc[date] = [];
      }

      acc[date].push(activity);

      return acc;
    },
    {} as Record<string, StudentActivityLog[]>,
  );

  return (
    <div className="space-y-8">
      {Object.entries(grouped).map(
        ([date, items]) => (
          <div key={date}>
            <h2 className="mb-4 text-lg font-semibold">
              {date}
            </h2>

            <div className="space-y-4">
              {items.map((activity) => (
                <Card
                  key={activity.id}
                  activity={activity}
                />
              ))}
            </div>
          </div>
        ),
      )}
    </div>
  );
}