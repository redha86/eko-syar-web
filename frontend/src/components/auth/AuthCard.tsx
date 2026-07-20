import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function AuthCard({
  children,
}: Props) {
  return (
    <div
      className="
        w-full
        max-w-md
        rounded-3xl
        bg-white
        p-8
        shadow-xl
        border
        border-slate-200
      "
    >
      {children}
    </div>
  );
}