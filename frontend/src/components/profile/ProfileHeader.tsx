import { UserCircle2 } from "lucide-react";

export function ProfileHeader() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-blue-500 p-8 text-white shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-blue-100">
            Student Center
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Profile Mahasiswa
          </h1>

          <p className="mt-2 text-blue-100">
            Kelola informasi akun dan pantau perkembangan belajarmu.
          </p>
        </div>

        <UserCircle2
          size={72}
          className="text-white/90"
        />
      </div>
    </div>
  );
}