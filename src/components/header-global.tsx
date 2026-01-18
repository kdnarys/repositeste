'use client';

import { motion } from 'framer-motion';
import { MapPin, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderGlobalProps {
    title: string;
    entityName?: string;
    children?: React.ReactNode;
    className?: string;
}

export function HeaderGlobal({
    title,
    children,
    className
}: HeaderGlobalProps) {
    return (
        <motion.header
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn(
                "flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
                "rounded-2xl border border-slate-200/60 bg-white/80 p-4 shadow-sm backdrop-blur-xl",
                className
            )}
        >
            {/* Lado Esquerdo: Contexto + Título */}
            <div className="flex items-center gap-3 md:gap-4">

                {/* Ícone de Localização (Contexto) */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-100 shadow-sm">
                    <MapPin className="h-5 w-5" />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                    {/* Nome da Entidade */}


                    {/* Separador (visível apenas em telas maiores) */}
                    <ChevronRight className="hidden h-4 w-4 text-slate-300 sm:block" />

                    {/* Título da Página */}
                    <h1 className="text-lg font-bold text-slate-800 tracking-tight">
                        {title}
                    </h1>
                </div>
            </div>

            {/* Lado Direito: Ações (Opcional) */}
            {children && (
                <div className="flex items-center gap-3 pl-2 md:pl-0">
                    {children}
                </div>
            )}
        </motion.header>
    );
}