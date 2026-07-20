interface Student {
  avatar: string;
  name: string;
  nim: string;
  email: string;
  phone?: string;
  semester?: number;
  package?: string;
  status?: string;
  joined?: string;
}

interface Props {
  student: Student;
}

export function StudentProfileCard({
  student,
}: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 p-6">

      <div className="flex flex-col items-center">

        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-4xl font-bold text-blue-700">
          {student.avatar && (student.avatar.startsWith("/") || student.avatar.startsWith("http")) ? (
            <img
              src={student.avatar.startsWith("/") ? `${(import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace("/api/v1", "")}${student.avatar}` : student.avatar}
              alt={student.name}
              className="h-full w-full object-cover"
            />
          ) : (
            student.avatar
          )}
        </div>

        <h2 className="mt-5 text-2xl font-bold text-center">

          {student.name}

        </h2>

        <p className="mt-1 text-slate-500">

          {student.nim}

        </p>

        <p className="text-slate-500">

          {student.email}

        </p>

        <div className="mt-4 w-full space-y-2 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          {student.phone && (
            <div className="flex items-center justify-between">
              <span className="font-medium">Nomor HP</span>
              <span>{student.phone}</span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="font-medium">Semester</span>
            <span>Semester {student.semester || "-"}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium">Paket</span>
            <span>{student.package || "-"}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium">Status</span>
            <span>{student.status || "-"}</span>
          </div>

          {student.joined && (
            <div className="flex items-center justify-between">
              <span className="font-medium">Bergabung</span>
              <span>{student.joined}</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}