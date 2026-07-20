import { StudentStatusBadge } from "./StudentStatusBadge";
import { StudentPackageBadge } from "./StudentPackageBadge";
import { StudentActionMenu } from "./StudentActionMenu";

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
  student: Student;
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

export function StudentRow({
  student,
  onView,
  onEdit,
  onDelete,
}: Props) {
  return (
    <tr className="border-b border-slate-100 transition-all duration-200 hover:bg-blue-50">

      <td className="px-5 py-4">
        <input type="checkbox" />
      </td>

      <td className="px-5 py-4">
        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-bold text-blue-700">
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

          <div>
            <h3 className="font-semibold">
              {student.name}
            </h3>

            <p className="text-sm text-slate-500">
              {student.nim}
            </p>

            <p className="text-xs text-slate-400">
              {student.email}
            </p>
          </div>

        </div>
      </td>

      <td className="px-5 py-4">
        Semester {student.semester}
      </td>

      <td className="px-5 py-4">
        <StudentPackageBadge
          packageName={student.package}
        />
      </td>

      <td className="px-5 py-4">

        <div className="w-28">

          <div className="mb-1 flex justify-between text-xs">

            <span>Progress</span>

            <span>{student.progress}%</span>

          </div>

          <div className="h-2 rounded-full bg-slate-200">

            <div
              className="h-2 rounded-full bg-[#7d1c27]"
              style={{
                width: `${student.progress}%`,
              }}
            />

          </div>

        </div>

      </td>

      <td className="px-5 py-4">
        <StudentStatusBadge
          status={student.status}
        />
      </td>

      <td className="px-5 py-4">
        {student.joined}
      </td>

      <td className="px-5 py-4">

        <StudentActionMenu
  student={student}
  onView={onView}
  onEdit={onEdit}
  onDelete={onDelete}
/>

      </td>

    </tr>
  );
}
