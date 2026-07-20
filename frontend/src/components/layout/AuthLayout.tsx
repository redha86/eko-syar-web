import { Outlet } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function AuthLayout() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* LEFT SIDE */}
      <div
        className="
          hidden
          lg:flex
          flex-col
          items-center
          justify-center
          bg-gradient-to-br
          from-blue-700
          to-blue-500
          text-white
          p-12
        "
      >
        <div className="max-w-md space-y-8">
          <div className="flex justify-center">
            <div className="rounded-3xl bg-white/20 p-6">
              <GraduationCap size={60} />
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-4xl font-bold">
              EKO SYAR LMS
            </h1>

            <p className="mt-5 text-lg leading-8 text-blue-100">
              Platform pembelajaran berbasis web yang
              membantu mahasiswa mengakses materi,
              mengerjakan kuis, dan memantau progres
              belajar secara mudah.
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div
        className="
          flex
          items-center
          justify-center
          bg-slate-100
          p-6
        "
      >
        <Outlet />
      </div>
    </div>
  );
}