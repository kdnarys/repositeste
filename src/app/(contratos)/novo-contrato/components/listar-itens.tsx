"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { ItemLocacao } from "../hook/use-Itens-locacao";

import { HugeiconsIcon } from "@hugeicons/react";
import { PackageIcon } from "@hugeicons/core-free-icons"; // qualquer ícone Hugeicons que você preferir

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
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {itens.map(item => {
                const quantidade = quantidades[item.id] || 0;
                const subtotal = quantidade * item.preco;

                const precoFormatado = item.preco.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                });

                const subtotalFormatado = subtotal.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                });

                return (
                    <Card
                        key={item.id}
                        className={quantidade > 0 ? "border-primary shadow-sm" : ""}
                    >
                        <CardContent className="space-y-4 p-6">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="font-semibold text-foreground">{item.nome}</p>
                                    <p className="text-sm text-muted-foreground">
                                        R$ {precoFormatado} / unidade
                                    </p>
                                </div>

                                <div className="flex flex-col items-end gap-2">
                                    <HugeiconsIcon
                                        icon={PackageIcon}
                                        className="h-7 w-7 text-primary"
                                    />

                                    <button
                                        className="text-xs text-destructive"
                                        onClick={() => onRemoverItem(item.id)}
                                        type="button"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-10 w-10 rounded-xl"
                                    onClick={() => onAtualizarQuantidade(item.id, -1)}
                                    type="button"
                                >
                                    –
                                </Button>

                                <span className="min-w-[3ch] text-center text-2xl font-bold">
                                    {quantidade}
                                </span>

                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-10 w-10 rounded-xl"
                                    onClick={() => onAtualizarQuantidade(item.id, 1)}
                                    type="button"
                                >
                                    +
                                </Button>
                            </div>

                            {quantidade > 0 && (
                                <div className="border-t pt-2">
                                    <p className="text-sm text-muted-foreground">Subtotal</p>
                                    <p className="text-lg font-bold text-primary">
                                        R$ {subtotalFormatado}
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
