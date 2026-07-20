import LogoEkoSyar from "@/assets/logoEko.png";

interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

export default function AuthHeader({
  title,
  subtitle,
}: AuthHeaderProps) {
  return (
    <div className="space-y-5 text-center">
      <div className="mx-auto h-20 w-20 overflow-hidden rounded-2xl bg-[#7d1c27] shadow-lg">
        <img src={LogoEkoSyar} alt="Eko Syar LMS" className="h-full w-full object-cover" />
      </div>

      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {title}
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          {subtitle}
        </p>
      </div>
    </div>
  );
}