import type { ReactNode } from "react";

interface ContentProps {
  children: ReactNode;
}

export function Content({
  children,
}: ContentProps) {
  return (
    <div className="mx-auto w-full max-w-7xl">
      {children}
    </div>
  );
}