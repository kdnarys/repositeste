"use client";

import type React from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/components/auth/auth-provider";

export function LoginForm() {
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            await login({ email, password });
            // redirecionamento fica por conta do AuthProvider (router.push('/dashboard') lá)
        } catch (err: any) {
            // tenta pegar mensagem da API, senão mostra erro genérico do Axios
            const msg =
                err?.response?.data?.message ||
                err?.response?.data?.error ||
                err?.message ||
                "Erro ao realizar login. Tente novamente.";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md space-y-8">
            {/* Logo / título – igual ao teu layout antigo */}
            <div className="mb-8 flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5D4E37] to-[#8D6E63]">
                    <svg
                        className="h-7 w-7 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                    </svg>
                </div>
                <div>
                    <h2 className="text-lg font-bold text-[#37474F]">LOCAÇÕES</h2>
                    <p className="text-xs text-[#78909C]">Sistema de Gestão</p>
                </div>
            </div>

            <div className="space-y-3">
                <h1 className="text-3xl font-bold text-[#37474F]">
                    Bem-vindo ao Portal de Locações
                </h1>
                <p className="text-[#78909C]">
                    Acesse sua conta para continuar
                </p>
            </div>

            {error && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <Label
                        htmlFor="email"
                        className="text-sm font-medium text-[#37474F]"
                    >
                        E-mail<span className="text-red-500">*</span>
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="seuemail@exemplo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="email"
                        className="h-12 rounded-xl border-0 bg-[#F5F5F5] placeholder:text-[#BDBDBD]"
                    />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="password"
                        className="text-sm font-medium text-[#37474F]"
                    >
                        Senha<span className="text-red-500">*</span>
                    </Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="Senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="current-password"
                        className="h-12 rounded-xl border-0 bg-[#F5F5F5] placeholder:text-[#BDBDBD]"
                    />
                    <div className="flex justify-end">
                        <button
                            type="button"
                            className="text-sm text-[#78909C] transition-colors hover:text-[#5D4E37]"
                        >
                            Esqueci minha senha
                        </button>
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={loading}
                    className="h-12 w-full rounded-xl bg-[#BDBDBD] text-base font-semibold text-[#616161] hover:bg-[#9E9E9E] disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {loading ? "Entrando..." : "Entrar"}
                </Button>
            </form>
        </div>
    );
}
