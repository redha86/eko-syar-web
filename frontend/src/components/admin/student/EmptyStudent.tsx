import { Users } from "lucide-react";

export function EmptyStudent() {
  return (
    <div className="flex flex-col items-center justify-center py-20">

      <Users
        size={70}
        className="text-slate-300"
      />

      <h3 className="mt-6 text-xl font-bold">
        Belum Ada Mahasiswa
      </h3>

      <p className="mt-2 text-slate-500">
        Tambahkan mahasiswa pertama untuk mulai menggunakan LMS.
      </p>

    </div>
  );
}