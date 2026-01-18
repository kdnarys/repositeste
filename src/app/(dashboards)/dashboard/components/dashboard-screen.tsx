"use client";

import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { useDashboardResumo } from "../hooks/use-dashboard-resumo";

import { HugeiconsIcon } from "@hugeicons/react";
import { PurseIcon } from "@hugeicons/core-free-icons";

// Novo Header Padronizado
import { HeaderGlobal } from "@/components/header-global";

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
            {/* Header Global com Botão de Ação */}
            <HeaderGlobal title="Dashboard">
                <Link href="/novo-contrato">
                    <Button className="flex h-10 items-center rounded-xl px-4 text-sm font-semibold shadow-sm transition-all hover:shadow-md">
                        <HugeiconsIcon
                            icon={PurseIcon}
                            className="mr-2 h-5 w-5 text-primary-foreground"
                        />
                        Novo Contrato
                    </Button>
                </Link>
            </HeaderGlobal>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Total do mês */}
                <Card className="shadow-sm transition-shadow hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total do Mês
                        </CardTitle>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10">
                            <HugeiconsIcon icon={PurseIcon} className="h-5 w-5 text-primary" />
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
                <Card className="shadow-sm transition-shadow hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pendentes
                        </CardTitle>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10">
                            <HugeiconsIcon icon={PurseIcon} className="h-5 w-5 text-accent" />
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
                <Card className="shadow-sm transition-shadow hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pagos
                        </CardTitle>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/20">
                            <HugeiconsIcon
                                icon={PurseIcon}
                                className="h-5 w-5 text-secondary-foreground"
                            />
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
                <Card className="shadow-sm transition-shadow hover:shadow-md">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            A Receber
                        </CardTitle>
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-chart-5/10">
                            <HugeiconsIcon icon={PurseIcon} className="h-5 w-5 text-chart-5" />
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
            <Card className="shadow-sm border-slate-200/60">
                <CardHeader>
                    <CardTitle className="text-xl font-semibold text-slate-800">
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
                                    className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 transition-colors hover:bg-slate-100 border border-slate-100"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm border border-slate-100 text-primary">
                                            <HugeiconsIcon
                                                icon={PurseIcon}
                                                className="h-6 w-6"
                                            />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800">
                                                {entrega.cliente}
                                            </p>
                                            <p className="text-sm text-slate-500">
                                                {entrega.itens}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-slate-800">
                                            {entrega.data}
                                        </p>
                                        <p className="text-sm font-medium text-slate-600 bg-slate-200/50 px-2 py-0.5 rounded-lg inline-block mt-1">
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