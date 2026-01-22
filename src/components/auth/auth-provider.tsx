// src/components/auth/auth-provider.tsx
'use client';

import { useRouter } from 'next/navigation';
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from 'react';

import { authenticate } from '@/usuariosmock/usuarios';
import {
    AuthUser,
    clearAuth,
    getStoredUser,
    setAuth,
} from '@/lib/auth';

type LoginPayload = {
    email: string;
    password: string;
};

type AuthContextType = {
    user: AuthUser | null;
    loading: boolean;
    login: (payload: LoginPayload) => Promise<void>;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    // inicializa estado a partir do localStorage
    useEffect(() => {
        const stored = getStoredUser();
        setUser(stored);
        setLoading(false);
    }, []);

    const login = useCallback(
        async ({ email, password }: LoginPayload) => {
            const { token, user: userFromApi } = await authenticate({ email, password });

            setAuth(token, userFromApi);
            setUser(userFromApi);

            router.push('/dashboard');
        },
        [router],
    );

    const logout = useCallback(async () => {
        clearAuth();
        setUser(null);
        router.replace('/login');
    }, [router]);

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return ctx;
}
