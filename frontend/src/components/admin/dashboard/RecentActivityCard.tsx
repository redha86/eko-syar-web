import { BookOpen, Shield, Award, LogIn } from "lucide-react";

interface ActivityItem {
  id?: string | number;
  action?: string;
  createdAt?: string;
  user?: {
    name?: string;
    email?: string;
  };
}

interface Props {
  activities: ActivityItem[];
}

export function RecentActivityCard({ activities }: Props) {
  const getIcon = (action?: string) => {
    switch (action) {
      case "LOGIN":
        return LogIn;

      case "QUIZ_STARTED":
      case "QUIZ_SUBMITTED":
        return Award;

      case "PACKAGE_ACTIVATED":
        return Shield;

      default:
        return BookOpen;
    }
  };

  if (activities.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
        <h2 className="mb-5 text-lg font-bold md:text-xl">
          Aktivitas Terbaru
        </h2>

        <p className="text-sm text-slate-500">
          Belum ada aktivitas terbaru.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
      <h2 className="mb-5 text-lg font-bold md:mb-6 md:text-xl">
        Aktivitas Terbaru
      </h2>

      <div className="space-y-4 md:space-y-5">
        {activities.map((item, index) => {
          const action =
            typeof item.action === "string"
              ? item.action
              : "";

          const createdAt =
            typeof item.createdAt === "string"
              ? item.createdAt
              : undefined;

          const userName =
            typeof item.user?.name === "string"
              ? item.user.name
              : "User";

          const userEmail =
            typeof item.user?.email === "string"
              ? item.user.email
              : "";

          const Icon = getIcon(action);

          return (
            <div
              key={
                typeof item.id === "string" ||
                typeof item.id === "number"
                  ? item.id
                  : index
              }
              className="flex items-start gap-3 md:gap-4"
            >
              {/* Icon */}
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#7d1c27] md:h-12 md:w-12">
                <Icon size={18} />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold md:text-base">
                  {action.replace(/_/g, " ") || "Aktivitas"}
                </h3>

                <p className="truncate text-xs text-slate-500 md:text-sm">
                  {userName}
                  {userEmail
                    ? ` (${userEmail})`
                    : ""}
                </p>
              </div>

              {/* Time */}
              <span className="flex-shrink-0 text-[11px] text-slate-400 md:text-xs">
                {createdAt
                  ? new Date(createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "-"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}