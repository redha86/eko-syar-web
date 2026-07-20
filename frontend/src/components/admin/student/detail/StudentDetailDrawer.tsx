
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui";
import { getStudentByIdRequest } from "@/api/student.api";
import { StudentProfileCard } from "./StudentProfileCard";
import { StudentLearningSummary } from "./StudentLearningSummary";
import { StudentLearningAnalytics } from "./StudentLearningAnalytics";
import { StudentModuleProgress } from "./StudentModuleProgress";
import { StudentQuizHistory } from "./StudentQuizHistory";
import { StudentLoginActivity } from "./StudentLoginActivity";

interface Student {
  id: string | number;
  avatar: string;
  name: string;
  nim: string;
  email: string;
  phone?: string;
  semester: number;
  package: string;
  packageId?: string;
  status: string;
  progress: number;
  joined: string;
}

interface Props {
  open: boolean;
  student: Student | null;
  onClose: () => void;
  onEdit: (student: Student) => void;
}

export function StudentDetailDrawer({
  open,
  student,
  onClose,
  onEdit,
}: Props) {
  const [detailStudent, setDetailStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !student) {
      setDetailStudent(null);
      return;
    }

    let isActive = true;

    const loadDetail = async () => {
      setLoading(true);
      try {
        const response = await getStudentByIdRequest(String(student.id));
        if (isActive) {
          const backendStudent = response.data?.data || response.data;
          setDetailStudent({
            ...student,
            ...backendStudent,
            avatar: backendStudent.avatar || student.avatar,
            name: backendStudent.name || student.name,
            nim: backendStudent.studentProfile?.nim || student.nim,
            email: backendStudent.email || student.email,
            phone: backendStudent.phone || student.phone,
            semester: backendStudent.studentProfile?.semester || student.semester,
            package: backendStudent.studentProfile?.package?.name || student.package,
            packageId: backendStudent.studentProfile?.packageId || student.packageId,
            status: backendStudent.status || student.status,
          });
        }
      } catch (error) {
        if (isActive) {
          setDetailStudent(student);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadDetail();

    return () => {
      isActive = false;
    };
  }, [open, student?.id]);

  if (!open || !student) return null;

  const displayStudent = detailStudent || student;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/50">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Content */}
      <div className="relative z-10 flex h-full w-full max-w-3xl flex-col bg-slate-50 shadow-2xl animate-in slide-in-from-right duration-300">
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Detail Mahasiswa</h2>
            <p className="text-sm text-slate-500">Informasi lengkap dan aktivitas belajar mahasiswa.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => {
                onClose();
                onEdit(student);
              }}
            >
              Edit Mahasiswa
            </Button>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Memuat detail mahasiswa...
            </div>
          ) : (
            <StudentProfileCard student={displayStudent as any} />
          )}
          <StudentLearningSummary />
          <StudentLearningAnalytics />
          <StudentModuleProgress />
          <StudentQuizHistory />
          <StudentLoginActivity />
        </div>
      </div>
    </div>
  );
}