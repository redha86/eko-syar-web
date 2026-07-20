import AuthCard from "@/components/auth/AuthCard";
import AuthHeader from "@/components/auth/AuthHeader";
import AuthFooter from "@/components/auth/AuthFooter";

export default function ForgotPasswordPage() {
  return (
    <AuthCard>
      <AuthHeader
        title="Lupa Password"
        subtitle="Reset password dikelola oleh administrator LMS."
      />

      <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Hubungi administrator untuk bantuan penggantian password. Endpoint reset password belum tersedia pada backend.
      </p>

      <AuthFooter text="Kembali ke" linkText="Login" to="/login" />
    </AuthCard>
  );
}