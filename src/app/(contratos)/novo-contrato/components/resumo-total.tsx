"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { PurseIcon } from "@hugeicons/core-free-icons"; // <- daqui vem o ícone

type ResumoTotalProps = {
    total: number;
};

export function ResumoTotal({ total }: ResumoTotalProps) {
    const valorFormatado = total.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    return (
        <div className="mt-8 rounded-3xl border border-accent/20 bg-accent/5 px-5 py-4 shadow-sm backdrop-blur-sm">
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15">
                    <HugeiconsIcon icon={PurseIcon} className="h-6 w-6 text-accent" />
                </div>

                <div className="space-y-1">
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Valor total da locação
                    </p>
                    <p className="text-2xl font-semibold leading-tight text-foreground">
                        R$ {valorFormatado}
                    </p>
                </div>
            </div>
        </div>
    );
}
