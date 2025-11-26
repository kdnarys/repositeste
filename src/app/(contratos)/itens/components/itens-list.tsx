// src/app/(contratos)/itens/components/itens-list.tsx
"use client";

import { Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

import type { Item } from "@/services/itens";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DeleteConfirmation from "@/components/sweetalert2/delete-confirmation";

type ItensListProps = {
    itens: Item[];
    loading: boolean;
    deletingId: number | null;
    onEdit?: (item: Item) => void;             // agora é opcional
    onDelete: (item: Item) => void | Promise<void>;
};

export function ItensList({
    itens,
    loading,
    deletingId,
    onEdit,
    onDelete,
}: ItensListProps) {
    const router = useRouter();

    const handleEditClick = (item: Item) => {
        // se quiser ainda reaproveitar o callback (ex: log, analytics, etc.)
        if (onEdit) {
            onEdit(item);
        }

        // navega pra tela de edição com o ID do item
    };

    return (
        <Card className="shadow-sm border-slate-200/60 mt-8">
            <CardHeader>
                <CardTitle className="text-base font-semibold">Itens cadastrados</CardTitle>
            </CardHeader>

            <CardContent>
                {loading ? (
                    <p className="text-sm text-muted-foreground">Carregando itens...</p>
                ) : itens.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        Nenhum item cadastrado até o momento.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left py-2 pr-4">Descrição</th>
                                    <th className="text-left py-2 pr-4">Diária</th>
                                    <th className="text-left py-2 pr-4">Semanal</th>
                                    <th className="text-left py-2 pr-4">Mensal</th>
                                    <th className="text-right py-2 pl-4">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {itens.map((item) => (
                                    <tr key={item.id} className="border-b last:border-0">
                                        <td className="py-2 pr-4">{item.descricao}</td>
                                        <td className="py-2 pr-4">
                                            {item.valorDiaria != null
                                                ? `R$ ${item.valorDiaria.toFixed(2)}`
                                                : "-"}
                                        </td>
                                        <td className="py-2 pr-4">
                                            {item.valorSemanal != null
                                                ? `R$ ${item.valorSemanal.toFixed(2)}`
                                                : "-"}
                                        </td>
                                        <td className="py-2 pr-4">
                                            {item.valorMensal != null
                                                ? `R$ ${item.valorMensal.toFixed(2)}`
                                                : "-"}
                                        </td>
                                        <td className="py-2 pl-4">
                                            <div className="flex justify-end gap-2">
                                                {/* EDITAR → navega para /contratos/itens/[id] */}
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    className="h-8 px-3"
                                                    onClick={() => handleEditClick(item)}
                                                >
                                                    <Pencil className="w-3 h-3 mr-1" />
                                                    Editar
                                                </Button>

                                                {/* EXCLUIR → modal de confirmação + callback onDelete */}
                                                <DeleteConfirmation
                                                    title="Excluir item"
                                                    text={`Tem certeza que deseja excluir o item "${item.descricao}"? Essa ação não poderá ser desfeita.`}
                                                    onConfirm={() => onDelete(item)}
                                                    trigger={
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-8 px-3 border-red-200 text-red-600 hover:bg-red-50"
                                                            disabled={deletingId === item.id}
                                                        >
                                                            <Trash2 className="w-3 h-3 mr-1" />
                                                            {deletingId === item.id ? "Excluindo..." : "Excluir"}
                                                        </Button>
                                                    }
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
