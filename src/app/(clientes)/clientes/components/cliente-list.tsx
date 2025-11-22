// src/app/(clientes)/clientes/components/cliente-list.tsx
"use client";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { type Cliente } from "@/services/clientes";

type Props = {
    clientes: Cliente[];
    loading: boolean;
};

export function ClienteList({ clientes, loading }: Props) {
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Clientes Cadastrados</CardTitle>
                <CardDescription>
                    Lista vinda da API <code>/g_clientes</code>. Novos cadastros
                    aparecem automaticamente aqui.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <p className="text-sm text-muted-foreground">
                        Carregando clientes...
                    </p>
                ) : clientes.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        Nenhum cliente cadastrado.
                    </p>
                ) : (
                    <div className="space-y-2">
                        {clientes.map(c => (
                            <div
                                key={c.id}
                                className="flex items-center justify-between rounded-2xl border bg-muted/30 p-3 text-sm"
                            >
                                <div>
                                    <p className="font-semibold text-foreground">
                                        {c.nome}
                                    </p>
                                    <p className="text-muted-foreground">
                                        {c.cpfFormatado && (
                                            <>
                                                CPF: {c.cpfFormatado}{" "}
                                            </>
                                        )}
                                        {c.telefoneFormatado && (
                                            <>• Tel: {c.telefoneFormatado}</>
                                        )}
                                    </p>
                                    {c.enderecoResidencial && (
                                        <p className="text-muted-foreground">
                                            Endereço: {c.enderecoResidencial}
                                            {c.bairroDescricao ? ` - ${c.bairroDescricao}` : ""}
                                        </p>
                                    )}
                                    {c.localEntrega && (
                                        <p className="text-muted-foreground">
                                            Local de Entrega: {c.localEntrega}
                                        </p>
                                    )}
                                </div>
                                {/* Futuro: botões de editar/excluir */}
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
