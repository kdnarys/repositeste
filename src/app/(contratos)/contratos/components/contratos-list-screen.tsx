'use client';

import Link from 'next/link';
import { Search, FileText, Calendar, DollarSign, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { HugeiconsIcon } from "@hugeicons/react";
import { PurseIcon } from "@hugeicons/core-free-icons";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { HeaderGlobal } from "@/components/header-global";

import { useContratosLista } from '../hooks/use-contratos-lista';
import { cn } from '@/lib/utils';

// Helper para status visual
const getStatusColor = (status: string) => {
    switch (status) {
        case 'pago': return 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-emerald-200';
        case 'pendente': return 'bg-amber-100 text-amber-700 hover:bg-amber-200 border-amber-200';
        default: return 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200';
    }
};

const getStatusIcon = (status: string) => {
    switch (status) {
        case 'pago': return <CheckCircle2 className="w-3.5 h-3.5" />;
        case 'pendente': return <Clock className="w-3.5 h-3.5" />;
        default: return <AlertCircle className="w-3.5 h-3.5" />;
    }
};

export function ContratosListScreen() {
    const { contratos, loading } = useContratosLista();

    return (
        <div className="space-y-8 p-8">
            {/* Header Global Padronizado */}
            <HeaderGlobal title="Gestão de Contratos">
                <div className="flex items-center gap-3">
                    <div className="relative w-64 hidden sm:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Buscar contrato..."
                            className="pl-9 h-10 rounded-xl bg-white/50 border-slate-200 focus:bg-white transition-all"
                        />
                    </div>
                    <Link href="/novo-contrato">
                        <Button className="h-10 rounded-xl px-4 gap-2 font-semibold shadow-sm hover:shadow transition-all">
                            <HugeiconsIcon icon={PurseIcon} className="h-5 w-5 text-primary-foreground" />
                            Novo Contrato
                        </Button>
                    </Link>
                </div>
            </HeaderGlobal>

            {/* Área de Filtros Rápidos */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {['Todos', 'Pagos', 'Pendentes', 'Cancelados'].map((filter) => (
                    <Button
                        key={filter}
                        variant="outline"
                        size="sm"
                        className="rounded-full border-slate-200 hover:bg-slate-100 hover:text-slate-900 px-4 h-8 text-xs font-medium transition-all active:scale-95"
                    >
                        {filter}
                    </Button>
                ))}
            </div>

            {/* Lista de Contratos */}
            <div className="space-y-4">
                {loading && (
                    <div className="py-12 text-center">
                        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
                        <p className="text-sm text-muted-foreground">Carregando contratos...</p>
                    </div>
                )}

                {!loading && contratos.length === 0 && (
                    <div className="py-16 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                        <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <h3 className="text-lg font-semibold text-slate-700">Nenhum contrato encontrado</h3>
                        <p className="text-sm text-slate-500 max-w-xs mx-auto mt-1">
                            Você ainda não possui contratos cadastrados ou nenhum corresponde à busca.
                        </p>
                    </div>
                )}

                {!loading && contratos.map(contrato => (
                    <Card
                        key={contrato.id}
                        className="group transition-all duration-200 hover:shadow-md hover:border-primary/20 border-slate-200/60 bg-white"
                    >
                        <CardContent className="p-5">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                                {/* Info Principal */}
                                <div className="flex items-start gap-4">
                                    <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-base font-bold text-slate-800 group-hover:text-primary transition-colors">
                                                {contrato.cliente}
                                            </h3>
                                            <Badge variant="outline" className="text-[10px] h-5 px-1.5 rounded text-slate-400 font-normal border-slate-200">
                                                #{contrato.id}
                                            </Badge>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar className="h-3.5 w-3.5" />
                                                {contrato.entrega}
                                            </span>
                                            <span className="hidden sm:inline text-slate-300">•</span>
                                            <span className="flex items-center gap-1.5">
                                                <DollarSign className="h-3.5 w-3.5" />
                                                {contrato.pagamento}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Status e Ações */}
                                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 mt-2 sm:mt-0">
                                    <div className="text-right">
                                        <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-0.5">Valor Total</p>
                                        <p className="text-lg font-bold text-slate-900">
                                            {contrato.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Badge
                                            variant="outline"
                                            className={cn(
                                                "h-8 px-3 rounded-lg gap-1.5 font-semibold transition-colors",
                                                getStatusColor(contrato.status)
                                            )}
                                        >
                                            {getStatusIcon(contrato.status)}
                                            <span className="capitalize">{contrato.status}</span>
                                        </Badge>

                                        <Link href={`/dashboard/contratos/${contrato.id}`}>
                                            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/5">
                                                <span className="sr-only">Ver detalhes</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6" /></svg>
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}