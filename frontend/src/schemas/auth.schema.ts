import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),

  password: z
    .string()
    .min(6, "Password minimal 6 karakter"),
});

export type LoginFormData = z.infer<typeof loginSchema>;



export const registerSchema = z
.object({

    fullname:z
        .string()
        .min(3,"Nama minimal 3 karakter"),

    email:z
        .string()
        .email("Email tidak valid"),

    password:z
        .string()
        .min(6,"Password minimal 6 karakter"),

    confirmPassword:z
        .string()

})
.refine((data)=>data.password===data.confirmPassword,{
    path:["confirmPassword"],
    message:"Konfirmasi password tidak sama"
});

export type RegisterFormData =
z.infer<typeof registerSchema>;