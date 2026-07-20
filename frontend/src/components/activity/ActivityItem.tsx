import {
  BookOpen,
  ClipboardList,
  CreditCard,
} from "lucide-react";

import type { StudentActivityLog } from "@/api/activity.api";

import { ActivityStatusBadge } from "./ActivityStatusBadge";

interface Props {
  activity: StudentActivityLog;
}

export function ActivityItem({
  activity,
}: Props) {
  const isLearning = activity.action.startsWith("QUIZ_");
  const isTransaction = activity.entity === "Transaction" || activity.entity === "Package";
  const status = activity.action === "QUIZ_SUBMITTED" ? "Selesai" : activity.action === "QUIZ_STARTED" ? "Dimulai" : "Tercatat";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full ${
              isLearning
                ? "bg-blue-100 text-[#7d1c27]"
                : "bg-orange-100 text-[#4D141C]"
            }`}
          >
            {isLearning ? (
              <BookOpen size={22} />
            ) : isTransaction ? (
              <CreditCard size={22} />
            ) : (
              <ClipboardList size={22} />
            )}
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">
              {activity.action.replace(/_/g, " ")}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {activity.entity}{activity.entityId ? ` #${activity.entityId}` : ""}
            </p>
          </div>
        </div>

        <div className="text-right">
          <ActivityStatusBadge
            status={status}
          />

          <p className="mt-3 text-sm text-slate-400">
            {new Date(activity.createdAt).toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </div>
  );
}