import type { ReactNode } from "react";

import { Label } from "@/components/ui/Label";
import { FormError } from "@/components/ui/FormError";

interface FormFieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

export function FormField({
  label,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {children}

      <FormError message={error} />
    </div>
  );
}