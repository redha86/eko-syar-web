import {
  useRef,
  useState,
  useMemo,
  useEffect,
} from "react";
import {
  X,
  Upload,
  User,
  Eye,
  EyeOff,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui";

interface Props {
  open: boolean;
  onClose: () => void;
  student: Student | null;
  onSave: (student: any) => Promise<void> | void;
  packages?: any[];
}

interface StudentForm {
  avatar: File | null;

  name: string;

  nim: string;

  email: string;

  phone: string;

  semester: string;

  package: string;

  password: string;

  confirmPassword: string;
}

interface Student {
  id: string | number;
  avatar: string;
  name: string;
  nim: string;
  email: string;
  semester: number;
  package: string;
  status: string;
  progress: number;
  joined: string;
}

const defaultForm: StudentForm = {
  avatar: null,

  name: "",

  nim: "",

  email: "",

  phone: "",

  semester: "",

  package: "",

  password: "",

  confirmPassword: "",
};

export function EditStudentModal({
  open,
  onClose,
  student,
  onSave,
  packages,
}: Props) {
  const fileInputRef =
    useRef<HTMLInputElement>(null);

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [preview, setPreview] =
    useState<string>("");

  const [currentAvatar, setCurrentAvatar] =
  useState<string>("");

  const [form, setForm] =
  useState<StudentForm>(defaultForm);

  const [errors, setErrors] =
    useState<Record<string, string>>({});

  useEffect(() => {
  if (!student) return;

  setForm({
    avatar: null,

    name: student.name,

    nim: student.nim,

    email: student.email,

    phone: (student as any).phone || "",

    semester: String(student.semester),

    package: (student as any).packageId || student.package,

    password: "",

    confirmPassword: "",
  });

  if (
  student.avatar &&
  student.avatar.startsWith("http")
) {
  setCurrentAvatar(student.avatar);
} else {
  setCurrentAvatar("");
}

setPreview("");
}, [student]);



  const updateField = (
    key: keyof StudentForm,
    value: string | File | null
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [key]: "",
    }));
  };

  const generatePassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let pass = "";

    for (let i = 0; i < 10; i++) {
      pass +=
        chars[
          Math.floor(
            Math.random() * chars.length
          )
        ];
    }

    setForm((prev) => ({
      ...prev,
      password: pass,
      confirmPassword: pass,
    }));
  };

  const handleImage = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      e.target.files?.[0];

    if (!file) return;

    updateField("avatar", file);

    setPreview("");
  };
  const removeImage = () => {
  setPreview("");
  setCurrentAvatar("");

  updateField("avatar", null);

  if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }
};

const resetForm = () => {
  setForm(defaultForm);

  setErrors({});

  setPreview("");

  setCurrentAvatar("");

  if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }
};

  const formValid = useMemo(() => {
  return (
    form.name.trim() !== "" &&
    form.nim.trim() !== "" &&
    form.email.trim() !== "" &&
    form.phone.trim() !== "" &&
    form.semester.trim() !== "" &&
    form.package.trim() !== ""
  );
}, [form]);


  const handleSubmit = async () => {
    const newErrors: Record<
      string,
      string
    > = {};

    if (
  form.password.length > 0 ||
  form.confirmPassword.length > 0
) {
  if (form.password.length < 8) {
    newErrors.password =
      "Minimal 8 karakter";
  }

  if (
    form.password !==
    form.confirmPassword
  ) {
    newErrors.confirmPassword =
      "Password tidak sama";
  }
}

    setErrors(newErrors);

    if (
      Object.keys(newErrors).length > 0
    )
      return;

    if (!student) return;

    let pkg = form.package;
    if (form.package === "premium") pkg = "Premium";
    if (form.package === "ultimate") pkg = "Ultimate";
    if (form.package === "basic") pkg = "Gratis";

    const updatedStudent = {
      ...student,
      name: form.name,
      nim: form.nim,
      email: form.email,
      phone: form.phone,
      semester: Number(form.semester),
      package: pkg,
      packageId: form.package,
      status: (student as any)?.status || "ACTIVE",
      password: form.password,
      confirmPassword: form.confirmPassword,
      avatar: form.avatar,
    };

    try {
      await onSave(updatedStudent);
      resetForm();
      onClose();
    } catch {
      // Keep the modal open so the user can retry after an error.
    }
  };

  const handleClose = () => {
  resetForm();

  onClose();
};

if (!open) return null;


  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

      <div className="flex max-h-[95vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">

        {/* HEADER */}

        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

          <div>

            <h2 className="text-2xl font-bold">
              Edit Mahasiswa
            </h2>

            <p className="mt-1 text-slate-500">
              Perbarui data mahasiswa
yang telah terdaftar
di LMS Ekonomi Syariah
UISI.
            </p>

          </div>

          <button
            onClick={handleClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={22} />
          </button>

        </div>

        {/* BODY */}

        <div className="flex-1 overflow-y-auto p-6">

          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">

            {/* ========================= */}

            {/* AVATAR */}

            {/* ========================= */}

            <div>

              <div className="rounded-3xl border border-slate-200 p-6">

                <h3 className="mb-6 text-lg font-bold">
                  Foto Profil
                </h3>

                <div className="flex flex-col items-center">

                  <div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-4 border-blue-100 bg-slate-100">

                   {preview ? (
  <img
    src={preview}
    className="h-full w-full object-cover"
    alt="Preview Avatar"
  />
) : currentAvatar ? (
  <img
    src={currentAvatar}
    className="h-full w-full object-cover"
    alt="Avatar Mahasiswa"
  />
) : (
  <User
    size={70}
    className="text-slate-400"
  />
)}

                  </div>

                  <input
                    ref={fileInputRef}
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                  />

                  <Button
                    className="mt-6 w-full gap-2"
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                  >
                    <Upload size={18} />
                    Upload Foto
                  </Button>

                  {(preview || currentAvatar) && (
  <Button
    variant="outline"
    type="button"
    onClick={removeImage}
    className="mt-3 w-full"
  >
    Hapus Foto
  </Button>
)}

                  <p className="mt-3 text-center text-xs text-slate-400">
                    JPG atau PNG maksimal 2 MB.
Unggah foto baru jika ingin mengganti foto lama.
                  </p>

                </div>

              </div>

            </div>

            {/* FORM */}
                        <div>

              <div className="grid gap-5 md:grid-cols-2">

                {/* Nama */}

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold">
                    Nama Lengkap
                  </label>

                  <input
                    value={form.name}
                    onChange={(e) =>
                      updateField(
                        "name",
                        e.target.value
                      )
                    }
                    placeholder="Masukkan nama lengkap"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
                  />

                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* NIM */}

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    NIM
                  </label>

                  <input
                    value={form.nim}
                    onChange={(e) =>
                      updateField(
                        "nim",
                        e.target.value
                      )
                    }
                    placeholder="220401xxxx"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
                  />

                  {errors.nim && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.nim}
                    </p>
                  )}
                </div>

                {/* Semester */}

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Semester
                  </label>

                  <select
                    value={form.semester}
                    onChange={(e) =>
                      updateField(
                        "semester",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3"
                  >
                    <option value="">
                      Pilih Semester
                    </option>

                    {[1,2,3,4,5,6,7,8].map((item)=>(
                      <option
                        key={item}
                        value={item}
                      >
                        Semester {item}
                      </option>
                    ))}
                  </select>

                  {errors.semester && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.semester}
                    </p>
                  )}
                </div>

                {/* Email */}

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Email UISI
                  </label>

                  <input
                    value={form.email}
                    onChange={(e)=>
                      updateField(
                        "email",
                        e.target.value
                      )
                    }
                    placeholder="mahasiswa@uisi.ac.id"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
                  />

                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Nomor HP */}

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Nomor HP
                  </label>

                  <input
                    value={form.phone}
                    onChange={(e)=>
                      updateField(
                        "phone",
                        e.target.value
                      )
                    }
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
                  />

                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Paket */}

                <div className="md:col-span-2">

                  <label className="mb-2 block text-sm font-semibold">
                    Paket Belajar
                  </label>

                  <select
                    value={form.package}
                    onChange={(e)=>
                      updateField(
                        "package",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3"
                  >
                    <option value="">
                      Pilih Paket
                    </option>

                    {packages && packages.length > 0 ? (
                      packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name}
                        </option>
                      ))
                    ) : (
                      <>
                        <option value="basic">
                          Basic
                        </option>

                        <option value="premium">
                          Premium
                        </option>

                        <option value="ultimate">
                          Ultimate
                        </option>
                      </>
                    )}

                  </select>

                  {errors.package && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.package}
                    </p>
                  )}

                </div>

                {/* PASSWORD */}

                <div>

                  <label className="mb-2 block text-sm font-semibold">
                    Password
                  </label>

                  <div className="relative">

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      value={form.password}
                      onChange={(e)=>
                        updateField(
                          "password",
                          e.target.value
                        )
                      }
                      placeholder="Kosongkan jika tidak diubah"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-24 outline-none"
                    />

                    <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">

                      <button
                        type="button"
                        onClick={()=>
                          setShowPassword(
                            !showPassword
                          )
                        }
                      >
                        {showPassword
                          ? <EyeOff size={18}/>
                          : <Eye size={18}/>}
                      </button>

                      <button
                        type="button"
                        onClick={generatePassword}
                      >
                        <RefreshCw size={18}/>
                      </button>

                    </div>

                  </div>

                  {errors.password && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.password}
                    </p>
                  )}

                </div>

                {/* Confirm Password */}

                <div>

                  <label className="mb-2 block text-sm font-semibold">
                    Konfirmasi Password
                  </label>

                  <div className="relative">

                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      value={form.confirmPassword}
                      onChange={(e)=>
                        updateField(
                          "confirmPassword",
                          e.target.value
                        )
                      }
                      placeholder="Konfirmasi password baru"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-16 outline-none"
                    />

                    <button
                      type="button"
                      onClick={()=>
                        setShowConfirmPassword(
                          !showConfirmPassword
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                    >
                      {showConfirmPassword
                        ? <EyeOff size={18}/>
                        : <Eye size={18}/>}
                    </button>

                  </div>
                  <p className="mt-2 text-xs text-slate-500">
  Biarkan kosong jika password tidak ingin diubah.
</p>

                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.confirmPassword}
                    </p>
                  )}

                </div>

              </div>

            </div>

          </div>

        </div>
                {/* FOOTER */}

        <div className="border-t border-slate-200 bg-white px-6 py-5">

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

            <Button
              variant="outline"
              onClick={handleClose}
            >
              Batal
            </Button>

            <Button
              disabled={!formValid}
              onClick={handleSubmit}
              className={`${
                !formValid
                  ? "cursor-not-allowed opacity-60"
                  : ""
              }`}
            >
              Update Mahasiswa
            </Button>

          </div>

        </div>

      </div>

    </div>
  );
}