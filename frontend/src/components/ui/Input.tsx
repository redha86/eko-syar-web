import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface Props
  extends InputHTMLAttributes<HTMLInputElement> {}

export function Input({
  className,
  ...props
}: Props) {
  return (
    <input
      className={cn(
        "w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100",
        className
      )}
      {...props}
    />
  );
}