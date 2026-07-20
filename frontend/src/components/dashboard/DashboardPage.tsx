import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/store/auth.store";
import { getStudentDashboardRequest } from "@/api/dashboard.api";
import { StatCard } from "@/components/dashboard/StatCard";
import { SectionTitle } from "@/components/dashboard/SectionTitle";
import { QuickAction } from "@/components/dashboard/QuickAction";
import { WelcomeCard } from "@/components/dashboard/WelcomeCard";
import { ProgressCard } from "@/components/dashboard/ProgressCard";
import { BookOpen, Award, CheckCircle, Shield, Clock, LogIn, AlertCircle, Bell, CreditCard, FileCheck2 } from "lucide-react";

const quickActions = [
  {
    title: "Lihat Modul",
    description: "Buka materi pembelajaran",
    href: "/modules",
  },
  {
    title: "Aktivitas",
    description: "Lihat progres belajar",
    href: "/activity",
  },
  {
    title: "Leaderboard",
    description: "Lihat peringkat",
    href: "/leaderboard",
  },
];

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const { data, isLoading, error } = useQuery({
    queryKey: ["student-dashboard"],
    queryFn: getStudentDashboardRequest,
  });

  if (isLoading) {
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
        <p className="text-slate-600">{error instanceof Error ? error.message : "Gagal memuat data dashboard."}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-96 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-slate-500">Data dashboard belum tersedia.</p>
      </div>
    );
  }

  const stats = [
    {
      title: "Paket Aktif",
      value: data?.profile?.packageName || "Gratis",
      icon: Shield,
      color: "bg-blue-50",
      iconColor: "text-[#7d1c27]",
    },
    {
      title: "Progress Belajar",
      value: `${data?.profile?.progress ?? 0}%`,
      icon: BookOpen,
      color: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Kuis Selesai",
      value: `${data?.stats?.completedQuizzesCount ?? 0} / ${data?.stats?.totalQuizzes ?? 0}`,
      icon: CheckCircle,
      color: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      title: "Kuis Lulus",
      value: `${data?.stats?.passedQuizzesCount ?? 0}`,
      icon: Award,
      color: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  const getActionIcon = (action?: string) => {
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

  const activityTimeline = data?.activityTimeline ?? [];

  return (
    <div className="space-y-8">
      <WelcomeCard name={user?.fullname || user?.name || "Mahasiswa"} semester={`Semester ${data?.profile?.semester ?? 1}`} />

      <section>
        <SectionTitle title="Ringkasan" subtitle="Progress pembelajaran Anda" />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StatCard key={item.title} title={item.title} value={item.value} icon={item.icon} color={item.color} iconColor={item.iconColor} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Progress Belajar" subtitle="Pantau perkembangan belajarmu" />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <ProgressCard
              percentage={data?.profile?.progress ?? 0}
              completedQuizzes={data?.stats?.completedQuizzesCount ?? 0}
              totalQuizzes={data?.stats?.totalQuizzes ?? 0}
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Ringkasan Belajar</h3>
            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <p>Progress saat ini: {data?.profile?.progress ?? 0}%</p>
              <p>Quiz lulus: {data?.stats?.passedQuizzesCount ?? 0}</p>
              <p>Paket aktif: {data?.profile?.packageName || "Gratis"}</p>
            </div>
          </div>
        </div>
      </section>

      {activityTimeline.length > 0 ? (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-800">Aktivitas Terbaru</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-5">
              {activityTimeline.map((item) => {
                const action = item.action;
                const entity = item.entity;
                const Icon = getActionIcon(action);
                return (
                  <div key={item.id} className="flex items-start gap-4">
                    <div className="rounded-xl bg-blue-100 p-3 text-[#7d1c27]">
                      <Icon size={18} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-800">{action.replace(/_/g, " ") || "Aktivitas"}</h3>
                      <p className="text-sm text-slate-500">{entity}{item.entityId ? ` #${item.entityId}` : ""}</p>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={12} />
                      {new Date(item.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <section>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
            Tidak ada aktivitas terbaru.
          </div>
        </section>
      )}

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2"><Bell size={19} className="text-blue-600" /><h2 className="font-semibold text-slate-800">Notifikasi Terbaru</h2></div>
          <div className="space-y-3">
            {(data.latestNotifications || []).length === 0 ? <p className="text-sm text-slate-500">Belum ada notifikasi.</p> : data.latestNotifications?.map((item) => (
              <div key={item.id} className="border-b border-slate-100 pb-3 last:border-0">
                <p className="text-sm font-medium text-slate-800">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500">{item.message}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2"><FileCheck2 size={19} className="text-green-600" /><h2 className="font-semibold text-slate-800">Sertifikat Terbaru</h2></div>
          <div className="space-y-3">
            {(data.latestCertificates || []).length === 0 ? <p className="text-sm text-slate-500">Belum ada sertifikat.</p> : data.latestCertificates?.map((item) => (
              <div key={item.id} className="border-b border-slate-100 pb-3 last:border-0"><p className="text-sm font-medium text-slate-800">{item.module.title}</p><p className="mt-1 text-xs text-slate-500">{item.certificateNumber}</p></div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2"><CreditCard size={19} className="text-amber-600" /><h2 className="font-semibold text-slate-800">Transaksi Terbaru</h2></div>
          <div className="space-y-3">
            {(data.recentTransactions || []).length === 0 ? <p className="text-sm text-slate-500">Belum ada transaksi.</p> : data.recentTransactions?.map((item) => (
              <div key={item.id} className="border-b border-slate-100 pb-3 last:border-0"><p className="text-sm font-medium text-slate-800">{item.package.name}</p><p className="mt-1 text-xs text-slate-500">{item.status}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-slate-800">Menu Cepat</h2>

        <div className="grid gap-4 md:grid-cols-3">
          {quickActions.map((item) => (
            <QuickAction key={item.title} title={item.title} description={item.description} href={item.href} />
          ))}
        </div>
      </section>
    </div>
  );
}