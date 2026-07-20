import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";

import {
  getStudentsRequest,
  createStudentRequest,
  updateStudentRequest,
  deleteStudentRequest,
  changeStudentPasswordRequest,
  exportStudentsRequest,
  importStudentsRequest,
} from "@/api/student.api";
import { getPackagesRequest } from "@/api/package.api";

import { StudentToolbar } from "@/components/admin/student/StudentToolbar";
import { StudentStats } from "@/components/admin/student/StudentStats";
import { StudentFilter } from "@/components/admin/student/StudentFilter";
import { StudentHeader } from "@/components/admin/student/StudentHeader";
import { StudentSearch } from "@/components/admin/student/StudentSearch";
import { StudentTable } from "@/components/admin/student/StudentTable";
import { EditStudentModal } from "@/components/admin/student/modal/EditStudentModal";
import { AddStudentModal } from "@/components/admin/student/modal/AddStudentModal";
import { StudentDetailDrawer } from "@/components/admin/student/detail/StudentDetailDrawer";

const mapBackendStudentToFrontend = (user: any) => {
  const profile = user.studentProfile || {};
  const pkg = profile.package || {};

  let joinedDate = "Baru";
  if (user.createdAt) {
    const date = new Date(user.createdAt);
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    joinedDate = `${String(date.getDate()).padStart(2, '0')} ${months[date.getMonth()]} ${date.getFullYear()}`;
  }

  const statusMap: Record<string, string> = {
    ACTIVE: "Aktif",
    INACTIVE: "Nonaktif",
    SUSPENDED: "Ditangguhkan"
  };

  const avatarFallback = user.name ? user.name.charAt(0).toUpperCase() : "?";

  return {
    id: user.id,
    avatar: user.avatar || avatarFallback,
    name: user.name,
    nim: profile.nim || "-",
    email: user.email,
    phone: user.phone || "",
    semester: profile.semester || 1,
    package: pkg.name || "Gratis",
    packageId: profile.packageId || "",
    status: statusMap[user.status] || user.status,
    progress: profile.progress || 0,
    joined: joinedDate,
  };
};

export default function StudentManagementPage() {
  const [studentList, setStudentList] = useState<any[]>([]);
  const [packages, setPackages] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterSemester, setFilterSemester] = useState("");
  const [filterPackage, setFilterPackage] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);

  const [openAdd, setOpenAdd] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params: any = {
        page: currentPage,
        limit: 5,
      };

      if (searchQuery) {
        params.search = searchQuery;
      }
      if (filterSemester) {
        params.semester = Number(filterSemester);
      }
      if (filterPackage) {
        params.packageId = filterPackage;
      }
      if (filterStatus) {
        const statusMap: Record<string, string> = {
          "Aktif": "ACTIVE",
          "Nonaktif": "INACTIVE",
          "Ditangguhkan": "SUSPENDED"
        };
        params.status = statusMap[filterStatus] || filterStatus;
      }

      const response = await getStudentsRequest(params);
      const resData = response.data?.data;

      if (resData && resData.items) {
        const mapped = resData.items.map(mapBackendStudentToFrontend);
        setStudentList(mapped);
        setTotalItems(resData.meta?.total || mapped.length);
        setTotalPages(resData.meta?.totalPages || 1);
      } else {
        setStudentList([]);
        setTotalItems(0);
        setTotalPages(1);
      }
    } catch (error) {
      toast.error("Gagal memuat daftar mahasiswa.");
    } finally {
      setLoading(false);
    }
  };

  const fetchPackages = async () => {
    try {
      const response = await getPackagesRequest();
      const resData = response.data?.data;
      if (Array.isArray(resData)) {
        setPackages(resData);
      } else if (resData && Array.isArray(resData.items)) {
        setPackages(resData.items);
      }
    } catch (error) {
      toast.error("Gagal memuat daftar paket.");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [currentPage, searchQuery, filterSemester, filterPackage, filterStatus]);

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleOpenDetail = (student: any) => {
    setSelectedStudent(student);
    setDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setDetailOpen(false);
    setSelectedStudent(null);
  };

  const handleAddStudent = async (newStudentForm: any) => {
    try {
      const formData = new FormData();
      formData.append("name", newStudentForm.name);
      formData.append("nim", newStudentForm.nim);
      formData.append("email", newStudentForm.email);
      formData.append("phone", newStudentForm.phone);
      formData.append("semester", String(newStudentForm.semester));
      formData.append("packageId", newStudentForm.package);
      formData.append("password", newStudentForm.password);
      if (newStudentForm.avatar) {
        formData.append("avatar", newStudentForm.avatar);
      }

      await createStudentRequest(formData);
      toast.success("Mahasiswa berhasil ditambahkan.");
      await fetchStudents();
      setOpenAdd(false);
    } catch (error: any) {
      const errMsg = error.response?.data?.message || "Gagal menambahkan mahasiswa";
      toast.error(errMsg);
      throw error;
    }
  };

  const handleEditStudent = async (updatedStudentForm: any) => {
    if (!selectedStudent) return;
    try {
      const formData = new FormData();
      formData.append("name", updatedStudentForm.name);
      formData.append("email", updatedStudentForm.email);
      formData.append("phone", updatedStudentForm.phone || "");
      formData.append("semester", String(updatedStudentForm.semester));
      formData.append("packageId", updatedStudentForm.package || "");
      if (updatedStudentForm.status) {
        const statusMap: Record<string, string> = {
          "Aktif": "ACTIVE",
          "Nonaktif": "INACTIVE",
          "Ditangguhkan": "SUSPENDED"
        };
        formData.append("status", statusMap[updatedStudentForm.status] || updatedStudentForm.status);
      }
      if (updatedStudentForm.avatar) {
        formData.append("avatar", updatedStudentForm.avatar);
      }

      await updateStudentRequest(selectedStudent.id, formData);

      if (updatedStudentForm.password) {
        await changeStudentPasswordRequest(selectedStudent.id, {
          password: updatedStudentForm.password,
          confirmPassword: updatedStudentForm.confirmPassword,
        });
      }

      toast.success("Mahasiswa berhasil diperbarui.");
      await fetchStudents();
      setOpenEdit(false);
      setSelectedStudent(null);
    } catch (error: any) {
      const errMsg = error.response?.data?.message || "Gagal mengupdate mahasiswa";
      toast.error(errMsg);
      throw error;
    }
  };

  const handleDeleteStudent = async (studentToDelete: any) => {
    if (confirm(`Apakah Anda yakin ingin menghapus mahasiswa ${studentToDelete.name}?`)) {
      try {
        await deleteStudentRequest(studentToDelete.id);
        toast.success("Mahasiswa berhasil dihapus.");
        fetchStudents();
      } catch (error: any) {
        const errMsg = error.response?.data?.message || "Gagal menghapus mahasiswa";
        toast.error(errMsg);
      }
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await importStudentsRequest(file);
      toast.success("Mahasiswa berhasil diimpor.");
      fetchStudents();
    } catch (error: any) {
      const errMsg = error.response?.data?.message || "Gagal mengimpor mahasiswa";
      toast.error(errMsg);
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleExport = async (format: 'xlsx' | 'csv' | 'pdf') => {
    try {
      const response = await exportStudentsRequest(format);
      const blob = new Blob([response.data], { type: response.headers['content-type'] as string });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `students_${Date.now()}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error: any) {
      toast.error("Gagal mengekspor mahasiswa.");
    }
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".xlsx,.csv"
        className="hidden"
      />

      <div className="space-y-6">
        <StudentHeader onAdd={() => setOpenAdd(true)} />

        <StudentToolbar
          total={totalItems}
          onImport={handleImportClick}
          onExport={handleExport}
          onRefresh={fetchStudents}
        />

        <StudentStats students={studentList} />

        <StudentFilter
          semester={filterSemester}
          onSemesterChange={(val) => {
            setFilterSemester(val);
            setCurrentPage(1);
          }}
          packageType={filterPackage}
          onPackageChange={(val) => {
            setFilterPackage(val);
            setCurrentPage(1);
          }}
          status={filterStatus}
          onStatusChange={(val) => {
            setFilterStatus(val);
            setCurrentPage(1);
          }}
          packages={packages}
        />

        <StudentSearch
          value={searchQuery}
          onChange={(val) => {
            setSearchQuery(val);
            setCurrentPage(1);
          }}
        />

        {loading ? (
          <div className="flex h-40 items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-sm">
            <p className="text-slate-500">Memuat data mahasiswa...</p>
          </div>
        ) : (
          <StudentTable
            students={studentList}
            onView={handleOpenDetail}
            onEdit={(student) => {
              setSelectedStudent(student);
              setOpenEdit(true);
            }}
            onDelete={handleDeleteStudent}
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={5}
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      <AddStudentModal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onAdd={handleAddStudent}
        packages={packages}
      />

      <StudentDetailDrawer
        open={detailOpen}
        student={selectedStudent}
        onClose={handleCloseDetail}
        onEdit={(student) => {
          setSelectedStudent(student);
          setOpenEdit(true);
        }}
      />

      <EditStudentModal
        open={openEdit}
        student={selectedStudent}
        onClose={() => {
          setOpenEdit(false);
          setSelectedStudent(null);
        }}
        onSave={handleEditStudent}
        packages={packages}
      />
    </>
  );
}
