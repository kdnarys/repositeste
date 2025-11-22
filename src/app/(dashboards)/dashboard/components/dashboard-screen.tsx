// src/app/(dashboards)/dashboard/components/dashboard-screen.tsx
"use client";

import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { useDashboardResumo } from "../hooks/use-dashboard-resumo";

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

export function DashboardScreen() {
    const { resumo, loading } = useDashboardResumo();

    return (
        <div className="space-y-8 p-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="mb-2 text-4xl font-bold text-foreground">Dashboard</h1>
                    <p className="text-muted-foreground">Visão geral do seu negócio</p>
                </div>

                {/* rota de novo contrato é /novo-contrato */}
                <Link href="/novo-contrato">
                    <Button size="lg" className="flex h-12 items-center rounded-2xl px-6">
                        <svg
                            className="mr-2 h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 4v16m8-8H4"
                            />
                        </svg>
                        Novo Contrato
                    </Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Total do mês */}
                <Card className="transition-shadow shadow-sm hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total do Mês
                        </CardTitle>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10">
                            <svg
                                className="h-5 w-5 text-primary"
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
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">
                            {loading ? "..." : resumo.totalContratosMes}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">contratos</p>
                    </CardContent>
                </Card>

                {/* Pendentes */}
                <Card className="transition-shadow shadow-sm hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pendentes
                        </CardTitle>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10">
                            <svg
                                className="h-5 w-5 text-accent"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">
                            {loading ? "..." : resumo.pendentes}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            aguardando confirmação
                        </p>
                    </CardContent>
                </Card>

                {/* Pagos */}
                <Card className="transition-shadow shadow-sm hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pagos
                        </CardTitle>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/20">
                            <svg
                                className="h-5 w-5 text-secondary-foreground"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">
                            {loading ? "..." : resumo.pagos}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            contratos quitados
                        </p>
                    </CardContent>
                </Card>

                {/* A receber */}
                <Card className="transition-shadow shadow-sm hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            A Receber
                        </CardTitle>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-chart-5/10">
                            <svg
                                className="h-5 w-5 text-chart-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-foreground">
                            {loading ? "..." : formatCurrency(resumo.aReceber)}
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">valor pendente</p>
                    </CardContent>
                </Card>
            </div>

            {/* Próximas Entregas */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle className="text-xl font-semibold">
                        Próximas Entregas
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <p className="text-sm text-muted-foreground">
                            Carregando próximas entregas...
                        </p>
                    ) : resumo.proximasEntregas.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            Nenhuma entrega agendada.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {resumo.proximasEntregas.map((entrega) => (
                                <div
                                    key={entrega.id}
                                    className="flex items-center justify-between rounded-2xl bg-muted/30 p-4 transition-colors hover:bg-muted/50"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                                            <svg
                                                className="h-6 w-6 text-primary"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-foreground">
                                                {entrega.cliente}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {entrega.itens}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-foreground">
                                            {entrega.data}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {formatCurrency(entrega.valor)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
