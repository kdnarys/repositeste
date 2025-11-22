"use client";

export function ResumoTotal({ total }: { total: number }) {
    return (
        <div className="mt-8 p-6 rounded-3xl bg-accent/10 border-2 border-accent/20">
            <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center">
                    <span className="text-3xl">💰</span>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground font-medium">
                        Valor Total da Locação
                    </p>
                    <p className="text-3xl font-bold">R$ {total},00</p>
                </div>
            </div>
        </div>
    );
}
