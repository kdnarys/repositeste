"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ItemLocacao } from "../hook/use-Itens-locacao";

type Props = {
    itens: ItemLocacao[];
    quantidades: Record<string, number>;
    onAtualizarQuantidade: (id: string, delta: number) => void;
    onRemoverItem: (id: string) => void;
};

export function ListaItens({
    itens,
    quantidades,
    onAtualizarQuantidade,
    onRemoverItem,
}: Props) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {itens.map((item) => {
                const q = quantidades[item.id] || 0;
                const subtotal = q * item.preco;

                return (
                    <Card
                        key={item.id}
                        className={q > 0 ? "border-primary shadow-sm" : ""}
                    >
                        <CardContent className="p-6 space-y-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="font-semibold text-foreground">{item.nome}</p>
                                    <p className="text-sm text-muted-foreground">
                                        R$ {item.preco},00 / unidade
                                    </p>
                                </div>

                                <div className="flex flex-col items-end gap-2">
                                    <span className="text-2xl">{item.icone ?? "📦"}</span>

                                    <button
                                        className="text-xs text-destructive"
                                        onClick={() => onRemoverItem(item.id)}
                                    >
                                        Remover
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-10 w-10 rounded-xl"
                                    onClick={() => onAtualizarQuantidade(item.id, -1)}
                                >
                                    –
                                </Button>

                                <span className="text-2xl font-bold min-w-[3ch] text-center">
                                    {q}
                                </span>

                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-10 w-10 rounded-xl"
                                    onClick={() => onAtualizarQuantidade(item.id, 1)}
                                >
                                    +
                                </Button>
                            </div>

                            {q > 0 && (
                                <div className="pt-2 border-t">
                                    <p className="text-sm text-muted-foreground">Subtotal</p>
                                    <p className="text-lg font-bold text-primary">
                                        R$ {subtotal},00
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
