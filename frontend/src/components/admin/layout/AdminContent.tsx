import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export function AdminContent({
    children,
}: Props) {
    return (
        <div className="mx-auto w-full max-w-7xl">
            {children}
        </div>
    );
}