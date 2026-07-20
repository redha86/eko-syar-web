import { StudentPagination } from "./StudentPagination";
import { StudentRow } from "./StudentRow";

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
  onView: (student: Student) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export function StudentTable({
  students,
  onView,
  onEdit,
  onDelete,
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}: Props) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-gradient-to-r from-slate-50 to-slate-100">

            <tr className="border-b border-slate-200 text-left text-sm font-semibold text-slate-700">

              <th className="px-5 py-4">
                <input type="checkbox" />
              </th>

              <th className="px-5 py-4">
                Mahasiswa
              </th>

              <th className="px-5 py-4">
                Semester
              </th>

              <th className="px-5 py-4">
                Paket
              </th>

              <th className="px-5 py-4">
                Progress
              </th>

              <th className="px-5 py-4">
                Status
              </th>

              <th className="px-5 py-4">
                Bergabung
              </th>

              <th className="px-5 py-4">
                Aksi
              </th>

            </tr>

          </thead>

          <tbody>

            {students.map((student) => (

              <StudentRow
  key={student.id}
  student={student}
  onView={onView}
  onEdit={onEdit}
  onDelete={onDelete}
/>

            ))}

          </tbody>

        </table>

      </div>

      <div className="border-t border-slate-200 p-5">

        <StudentPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={onPageChange}
        />

      </div>

    </div>
  );
}