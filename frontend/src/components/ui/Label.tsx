import type { LabelHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface Props
  extends LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({
  className,
  children,
  ...props
}: Props) {
  return (
    <label
      className={cn(
        "mb-2 block text-sm font-medium text-slate-700",
        className
      )}
      {...props}
    >
      {children}
    </label>
  );
}