import api, { unwrapApiResponse } from "./axios";

export interface DashboardNotification {
  id: string;
  title: string;
  message: string;
}

export interface DashboardCertificate {
  id: string;
  certificateNumber: string;
  module: {
    title: string;
  };
}

export interface DashboardTransaction {
  id: string;
  status: string;
  package: {
    name: string;
  };
}

export interface DashboardActivity {
  id: string;
  action: string;
  entity: string;
  entityId: string | null;
  createdAt: string;
}

export interface StudentDashboardResponse {
  profile?: {
    nim?: string;
    semester?: number;
    progress?: number;
    packageName?: string;
  };
  stats?: {
    completedQuizzesCount?: number;
    passedQuizzesCount?: number;
    completionPercentage?: number;
    totalModules?: number;
    totalQuizzes?: number;
  };
  latestNotifications?: DashboardNotification[];
  latestCertificates?: DashboardCertificate[];
  recentTransactions?: DashboardTransaction[];
  activityTimeline?: DashboardActivity[];
}

export interface AdminDashboardResponse {
  stats?: {
    totalStudents?: number;
    totalPackages?: number;
    totalModules?: number;
    totalQuizzes?: number;
    totalTransactions?: number;
    pendingTransactions?: number;
    approvedTransactions?: number;
    rejectedTransactions?: number;
    certificatesGenerated?: number;
    totalRevenue?: number;
  };
  latestTransactions?: Array<Record<string, unknown>>;
  latestStudents?: Array<Record<string, unknown>>;
  latestActivities?: Array<Record<string, unknown>>;
}

export interface AnalyticsResponse {
  monthlyRegistrations?: Array<{ month: string; value: number }>;
  monthlyPurchases?: Array<{ month: string; value: number }>;
  packagePopularity?: Array<{ name: string; studentsCount: number }>;
}

export const getStudentDashboardRequest = async () => {
  const response = await api.get("/dashboard/student");
  return unwrapApiResponse<StudentDashboardResponse>(response);
};

export const getAdminDashboardRequest = async () => {
  const response = await api.get("/dashboard/admin");
  return unwrapApiResponse<AdminDashboardResponse>(response);
};

export const getAnalyticsRequest = async () => {
  const response = await api.get("/dashboard/analytics");
  return unwrapApiResponse<AnalyticsResponse>(response);
};
