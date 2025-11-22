// src/components/protected-layout.tsx
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { Sidebar } from '@/components/sidebar';
import { useAuth } from '@/components/auth/auth-provider';

const PUBLIC_ROUTES = ['/login', '/']; // homepage pode redirecionar depois

export function ProtectedLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const pathname = usePathname() || '/';
    const router = useRouter();

    const isPublic = PUBLIC_ROUTES.includes(pathname);

    useEffect(() => {
        if (loading) return;
        if (!user && !isPublic) {
            router.replace('/login');
        }
    }, [user, loading, isPublic, router]);

    if (isPublic) {
        return <>{children}</>;
    }

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center text-sm text-muted-foreground">
                Carregando...
            </div>
        );
    }
    if (!user) return null;

    return (
        <div className="flex min-h-screen max-w-full overflow-x-hidden">
            <Sidebar />
            <div className="min-w-0 flex-1">{children}</div>
        </div>
    );
}
