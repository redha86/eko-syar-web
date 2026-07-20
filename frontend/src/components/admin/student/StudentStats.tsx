import {
  Users,
  UserCheck,
  Crown,
  GraduationCap,
} from "lucide-react";

interface Student {
  id: string | number;
  avatar: string;
  name: string;
  nim: string;
  email: string;
  semester: number;
  package: string;
  status: string;
  progress: number;
  joined: string;
}

interface Props {
  students: Student[];
}

export function StudentStats({ students }: Props) {
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === "Aktif").length;
  const premiumStudents = students.filter((s) => s.package === "Premium").length;
  const basicStudents = students.filter((s) => s.package === "Gratis" || s.package === "Basic").length;

  const stats = [
    {
      title: "Total Mahasiswa",
      value: String(totalStudents),
      icon: Users,
      color: "bg-blue-100 text-[#7d1c27]",
    },
    {
      title: "Mahasiswa Aktif",
      value: String(activeStudents),
      icon: UserCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Premium",
      value: String(premiumStudents),
      icon: Crown,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Basic",
      value: String(basicStudents),
      icon: GraduationCap,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  {item.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {item.value}
                </h2>

              </div>

              <div
                className={`rounded-xl p-3 ${item.color}`}
              >
                <Icon size={22} />
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}