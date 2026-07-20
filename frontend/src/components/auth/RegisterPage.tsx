import AuthCard from "@/components/auth/AuthCard";
import AuthFooter from "@/components/auth/AuthFooter";
import AuthHeader from "@/components/auth/AuthHeader";

export default function RegisterPage() {
  return (
    <AuthCard>
      <AuthHeader title="Pendaftaran Akun" subtitle="Akun mahasiswa dibuat oleh administrator LMS." />

      <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Hubungi administrator jika Anda memerlukan akun baru. Pendaftaran mandiri belum tersedia pada layanan backend.
      </p>

      <AuthFooter text="Sudah punya akun?" linkText="Masuk" to="/login" />
    </AuthCard>
  );
}