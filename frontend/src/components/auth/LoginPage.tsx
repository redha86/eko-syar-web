import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";

import AuthCard from "@/components/auth/AuthCard";
import AuthFooter from "@/components/auth/AuthFooter";
import AuthHeader from "@/components/auth/AuthHeader";
import PasswordInput from "@/components/auth/PasswordInput";
import { FormCheckbox } from "../form/FormCheckbox";
import { FormField } from "../form/FormField";
import { Button, Input } from "../ui";
import { loginSchema, type LoginFormData } from "@/schemas/auth.schema";
import { useAuthStore } from "@/store/auth.store";
import { login } from "@/services/auth.service";

export default function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const payload = await login(data);
      setAuth(payload.accessToken, payload.refreshToken, payload.user);

      if (payload.user.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      const axiosError = error as { response?: { data?: { message?: string } } };
      const message = axiosError.response?.data?.message || "Email atau password salah";
      setError("root", { message });
    }
  };

  return (
    <AuthCard>
      <AuthHeader title="Selamat Datang" subtitle="Silakan login ke akun Anda" />

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
        <FormField label="Email" error={errors.email?.message}>
          <Input type="email" {...register("email")} />
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <PasswordInput {...register("password")} />
        </FormField>

        <div className="flex items-center justify-between">
          <FormCheckbox label="Remember Me" />

          <Link to="/forgot-password" className="text-sm text-[#7d1c27] hover:underline">
            Lupa Password?
          </Link>
        </div>

        {errors.root?.message ? (
          <p className="text-sm text-[#7d1c27]">{errors.root.message}</p>
        ) : null}

        <Button disabled={isSubmitting}>
          {isSubmitting ? "Memproses..." : "Masuk"}
        </Button>
      </form>

      <AuthFooter text="Belum punya akun?" linkText="Daftar" to="/register" />
    </AuthCard>
  );
}