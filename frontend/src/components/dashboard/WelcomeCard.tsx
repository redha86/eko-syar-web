import { GraduationCap } from "lucide-react";

interface WelcomeCardProps {
  name: string;
  semester: string;
}

export function WelcomeCard({
  name,
  semester,
}: WelcomeCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#7d1c27] to-[#4D141C] p-8 text-white shadow-lg">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm opacity-90">
            Selamat Datang 👋
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            {name}
          </h1>

          <p className="mt-2 text-blue-100">
            Semoga harimu menyenangkan.
            Yuk lanjutkan proses belajarmu!
          </p>

          <span className="mt-5 inline-block rounded-full bg-white/20 px-4 py-2 text-sm">
            {semester}
          </span>
        </div>

        <div className="hidden rounded-3xl bg-white/10 p-6 md:block">
          <GraduationCap size={80} />
        </div>
      </div>
    </div>
  );
}