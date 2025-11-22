// src/components/protected-layout.tsx
"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/sidebar";

const HIDE_SIDEBAR_ROUTES = ["/login"]; // adiciona outras se quiser

type Props = {
    children: React.ReactNode;
};

export function ProtectedLayout({ children }: Props) {
    const pathname = usePathname();

    const hideSidebar = HIDE_SIDEBAR_ROUTES.some((p) => pathname.startsWith(p));

    if (hideSidebar) {
        return <>{children}</>;
    }

    return (
        <div className="flex min-h-screen max-w-full overflow-x-hidden">
            <Sidebar />
            <main className="min-w-0 flex-1">{children}</main>
        </div>
    );
}
