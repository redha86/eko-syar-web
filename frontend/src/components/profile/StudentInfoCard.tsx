import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Mail,
  GraduationCap,
  IdCard,
} from "lucide-react";

import { Button } from "@/components/ui";
import { EditProfileModal } from "@/components/profile/modal/EditProfileModal";
import { getStudentProfileRequest } from "@/api/profile.api";

export function StudentInfoCard() {
  const [editOpen, setEditOpen] = useState(false);
  const queryClient = useQueryClient();
  const profileQuery = useQuery({ queryKey: ["student-profile"], queryFn: getStudentProfileRequest });

  if (profileQuery.isLoading) {
    return <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">Memuat profil...</div>;
  }

  if (profileQuery.error || !profileQuery.data) {
    return <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-700">Profil tidak dapat dimuat.</div>;
  }

  const profile = profileQuery.data;

  const initials = profile.name?.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "?";
  const avatarUrl = profile.avatar
    ? `${(import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace(/\/api\/v[12]\/?$/, "")}${profile.avatar}`
    : "";

  return (
    <>
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-700">
              {avatarUrl ? <img src={avatarUrl} alt="Avatar profil" className="h-full w-full rounded-full object-cover" /> : initials}
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                {profile.name}
              </h2>

              <p className="text-slate-500">
                Mahasiswa Ekonomi Syariah UISI
              </p>
            </div>
          </div>

          <Button onClick={() => setEditOpen(true)}>
            Edit Profile
          </Button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="flex items-center gap-3">
            <IdCard className="text-[#7d1c27]" />
            <div>
              <p className="text-sm text-slate-500">
                NIM
              </p>

              <h3 className="font-semibold">
                {profile.studentProfile?.nim || "-"}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <GraduationCap className="text-[#7d1c27]" />
            <div>
              <p className="text-sm text-slate-500">
                Program Studi
              </p>

              <h3 className="font-semibold">
                Ekonomi Syariah
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="text-[#7d1c27]" />
            <div>
              <p className="text-sm text-slate-500">
                Email
              </p>

              <h3 className="font-semibold">
                {profile.email}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <GraduationCap className="text-[#7d1c27]" />
            <div>
              <p className="text-sm text-slate-500">
                Semester
              </p>

              <h3 className="font-semibold">
                {profile.studentProfile?.semester ? `Semester ${profile.studentProfile.semester}` : "-"}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <EditProfileModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        profile={profile}
        onUpdated={() => queryClient.invalidateQueries({ queryKey: ["student-profile"] })}
      />
    </>
  );
}