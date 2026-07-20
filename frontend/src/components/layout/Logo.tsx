import  LogoEkoSyar  from "@/assets/logoEko.png";

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-[#7d1c27] text-white shadow-md">
        <img src={LogoEkoSyar} alt="Eko Syar LMS" className="h-full w-full object-cover" />
      </div>

      <div>
        <h2 className="text-lg font-bold tracking-tight text-slate-800">
  EKO SYAR
</h2>

<p className="text-xs text-slate-500">
  LMS Platform
</p>
      </div>
    </div>
  );
}