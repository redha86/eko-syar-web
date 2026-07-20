import {
  Monitor,
  Globe,
  Clock3,
  MapPin,
  Smartphone,
} from "lucide-react";

const loginInfo = {
  lastLogin: "18 Juli 2026 • 08:32 WIB",
  device: "Windows 11",
  browser: "Google Chrome 138",
  ip: "103.52.xxx.xxx",
  location: "Gresik, Jawa Timur",
};

export function StudentLoginActivity() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">

      <div className="mb-6">

        <h2 className="text-lg font-bold">
          Login Activity
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Informasi login terakhir mahasiswa.
        </p>

      </div>

      <div className="grid gap-4 md:grid-cols-2">

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">

          <div className="rounded-xl bg-blue-100 p-3">
            <Clock3
              className="text-[#7d1c27]"
              size={22}
            />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Last Login
            </p>

            <h3 className="font-semibold">
              {loginInfo.lastLogin}
            </h3>
          </div>

        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">

          <div className="rounded-xl bg-green-100 p-3">
            <Monitor
              className="text-green-600"
              size={22}
            />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Device
            </p>

            <h3 className="font-semibold">
              {loginInfo.device}
            </h3>
          </div>

        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">

          <div className="rounded-xl bg-orange-100 p-3">
            <Smartphone
              className="text-orange-600"
              size={22}
            />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Browser
            </p>

            <h3 className="font-semibold">
              {loginInfo.browser}
            </h3>
          </div>

        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">

          <div className="rounded-xl bg-purple-100 p-3">
            <Globe
              className="text-purple-600"
              size={22}
            />
          </div>

          <div>
            <p className="text-sm text-slate-500">
              IP Address
            </p>

            <h3 className="font-semibold">
              {loginInfo.ip}
            </h3>
          </div>

        </div>

      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 p-4">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-red-100 p-3">

            <MapPin
              className="text-red-600"
              size={22}
            />

          </div>

          <div>

            <p className="text-sm text-slate-500">
              Lokasi Login
            </p>

            <h3 className="font-semibold">
              {loginInfo.location}
            </h3>

          </div>

        </div>

      </div>

    </div>
  );
}