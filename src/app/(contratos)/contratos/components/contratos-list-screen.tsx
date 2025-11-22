// src/app/(contratos)/contratos/components/contratos-list-screen.tsx
'use client';

import Link from 'next/link';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { useContratosLista } from '../hooks/use-contratos-lista';

export function ContratosListScreen() {
    const { contratos, loading } = useContratosLista();

    return (
        <div className="space-y-8 p-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="mb-2 text-4xl font-bold text-foreground">Contratos</h1>
                    <p className="text-muted-foreground">
                        Gerencie todos os contratos de locação
                    </p>
                </div>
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

            {/* Filters (visual) */}
            <div className="flex gap-3">
                <Button variant="outline" className="rounded-2xl bg-transparent">
                    Todos
                </Button>
                <Button variant="outline" className="rounded-2xl bg-transparent">
                    Pagos
                </Button>
                <Button variant="outline" className="rounded-2xl bg-transparent">
                    Pendentes
                </Button>
            </div>

            {/* Lista */}
            <div className="space-y-4">
                {loading && (
                    <p className="text-sm text-muted-foreground">
                        Carregando contratos...
                    </p>
                )}

                {!loading && contratos.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                        Nenhum contrato encontrado.
                    </p>
                )}

                {!loading &&
                    contratos.map(contrato => (
                        <Card
                            key={contrato.id}
                            className="transition-all shadow-sm hover:shadow-md"
                        >
                            <CardContent className="p-6">
                                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                                    <div className="flex flex-1 items-center gap-4">
                                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                                            <svg
                                                className="h-7 w-7 text-primary"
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
                                        <div className="space-y-1">
                                            <p className="text-lg font-semibold text-foreground">
                                                {contrato.cliente}
                                            </p>
                                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <svg
                                                        className="h-4 w-4"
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
                                                    {contrato.entrega}
                                                </span>
                                                <span>•</span>
                                                <span>{contrato.pagamento}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-sm text-muted-foreground">Total</p>
                                            <p className="text-xl font-bold text-foreground">
                                                {contrato.total.toLocaleString('pt-BR', {
                                                    style: 'currency',
                                                    currency: 'BRL',
                                                })}
                                            </p>
                                        </div>

                                        <Badge
                                            variant={
                                                contrato.status === 'pago' ? 'default' : 'secondary'
                                            }
                                            className="h-8 rounded-xl px-4"
                                        >
                                            {contrato.status === 'pago'
                                                ? 'Pago'
                                                : contrato.status === 'pendente'
                                                    ? 'Pendente'
                                                    : contrato.status}
                                        </Badge>

                                        <Link href={`/dashboard/contratos/${contrato.id}`}>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                                className="h-10 w-10 rounded-xl bg-transparent"
                                            >
                                                <svg
                                                    className="h-5 w-5"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                    />
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                    />
                                                </svg>
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
            </div>
        </div>
    );
}
