import { useEffect, useState } from "react";
import { getAdminDashboardRequest, getAnalyticsRequest, type AdminDashboardResponse, type AnalyticsResponse } from "@/api/dashboard.api";
import { AdminChartCard } from "@/components/admin/dashboard/AdminChartCard";
import { RecentActivityCard } from "@/components/admin/dashboard/RecentActivityCard";
import { RecentTransactionCard } from "@/components/admin/dashboard/RecentTransactionCard";
import { AdminStatCard } from "@/components/admin/dashboard/AdminStatCard";
import { AdminWelcomeCard } from "@/components/admin/dashboard/AdminWelcomeCard";
import { QuickActionSection } from "@/components/admin/dashboard/QuickActionSection";
import { Users, BookOpen, Shield, DollarSign, ClipboardList, AlertCircle } from "lucide-react";

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminDashboardResponse | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError(null);
        const [dashboard, analyticsPayload] = await Promise.all([getAdminDashboardRequest(), getAnalyticsRequest()]);
        if (isMounted) {
          setData(dashboard);
          setAnalytics(analyticsPayload);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Gagal memuat data dashboard admin.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    void loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-96 flex-col items-center justify-center gap-4 rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <AlertCircle className="text-red-500" size={36} />
        <p className="text-slate-600">{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-96 flex-col items-center justify-center gap-4">
        <p className="text-slate-500">Data dashboard admin belum tersedia.</p>
      </div>
    );
  }

  const stats = [
    {
      title: "Total Mahasiswa",
      value: data?.stats?.totalStudents ?? 0,
      icon: Users,
      color: "blue",
    },
    {
      title: "Total Paket",
      value: data?.stats?.totalPackages ?? 0,
      icon: Shield,
      color: "green",
    },
    {
      title: "Total Modul",
      value: data?.stats?.totalModules ?? 0,
      icon: BookOpen,
      color: "orange",
    },
    {
      title: "Total Kuis",
      value: data?.stats?.totalQuizzes ?? 0,
      icon: ClipboardList,
      color: "purple",
    },
    {
      title: "Total Pendapatan",
      value: data?.stats?.totalRevenue ?? 0,
      icon: DollarSign,
      color: "yellow",
    },
  ];

  return (
    <div className="space-y-8">
      <AdminWelcomeCard />

      <QuickActionSection />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((item) => (
          <AdminStatCard key={item.title} {...item} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AdminChartCard analytics={analytics} />
        </div>

        <RecentActivityCard activities={data?.latestActivities ?? []} />
      </div>

      <RecentTransactionCard transactions={data?.latestTransactions ?? []} />
    </div>
  );
}