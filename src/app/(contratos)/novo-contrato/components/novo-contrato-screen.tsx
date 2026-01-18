"use client";

import { useMemo, useState } from "react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// Imports dos componentes locais (assumindo que estão na mesma pasta ou ajustados)
import { ListaItens } from "./listar-itens";
import { ResumoTotal } from "./resumo-total";
import { useItensLocacao, type ItemLocacao } from "../hook/use-Itens-locacao";
import { FormularioPagamento, type DadosPagamento } from "./form-pagamento";
import { BotaoGerarContrato } from "./gera-contrato";

// Hooks e Tipos
import { useClientes } from "@/app/(clientes)/clientes/hooks/use-clientes";
import type { Cliente } from "@/services/clientes";
import { useItens } from "@/app/(contratos)/itens/hooks/use-itens";

// Novos Componentes Padronizados
import { HeaderGlobal } from "@/components/header-global";
import { ClienteResumoModal } from "@/app/(contratos)/novo-contrato/components/cliente-resumo-modal";

export function NovoContratoScreen() {
    const [clienteId, setClienteId] = useState<string>("");
    const [dadosPagamento, setDadosPagamento] = useState<DadosPagamento>({});

    // CLIENTES (API)
    const { clientes, loadingList: loadingClientes } = useClientes();

    const clienteSelecionado: Cliente | null = useMemo(
        () => clientes.find((c) => String(c.id) === clienteId) ?? null,
        [clientes, clienteId]
    );

    // ITENS (API)
    const { itens: itensApi, loading: loadingItensApi } = useItens();

    const itensBase: ItemLocacao[] = useMemo(
        () =>
            itensApi.map((it) => ({
                id: String(it.id),
                nome: it.descricao,
                preco: it.valorDiaria ?? 0,
            })),
        [itensApi]
    );

    const { itens, quantidades, total, removerItem, atualizarQuantidade } =
        useItensLocacao(itensBase);

    return (
        <div className="space-y-8 p-8">
            {/* Header Global Padronizado */}
            <HeaderGlobal title="Novo Contrato de Locação" />

            {/* Seleção de Cliente */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Cliente</CardTitle>
                    <CardDescription>
                        {loadingClientes
                            ? "Carregando clientes..."
                            : "Selecione um cliente já cadastrado para vincular ao contrato."}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <Label className="mb-1 block text-sm font-medium text-muted-foreground">
                                Cliente
                            </Label>

                            <Select value={clienteId} onValueChange={setClienteId}>
                                <SelectTrigger className="h-12 w-full rounded-xl bg-background">
                                    <SelectValue placeholder="Selecione um cliente..." />
                                </SelectTrigger>

                                <SelectContent>
                                    {clientes.map((c) => (
                                        <SelectItem key={c.id} value={String(c.id)}>
                                            {c.nome} {c.telefone ? `- (${c.telefone})` : ""}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Resumo + modal de cliente */}
                        <div className="flex items-end">
                            <ClienteResumoModal cliente={clienteSelecionado} />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Itens da locação */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Itens da Locação</CardTitle>
                    <CardDescription>
                        {loadingItensApi
                            ? "Carregando itens cadastrados na API..."
                            : "Selecione a quantidade de cada item para este contrato."}
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                    <ListaItens
                        itens={itens}
                        quantidades={quantidades}
                        onAtualizarQuantidade={atualizarQuantidade}
                        onRemoverItem={removerItem}
                    />

                    <ResumoTotal total={total} />
                </CardContent>
            </Card>

            {/* Pagamento e finalização */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Pagamento e Datas</CardTitle>
                    <CardDescription>
                        Informações de pagamento e agendamento
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <FormularioPagamento
                        valorInicial={{}}
                        onChange={setDadosPagamento}
                    />

                    <div className="mt-6 flex justify-end">
                        {clienteSelecionado ? (
                            <BotaoGerarContrato
                                cliente={clienteSelecionado}
                                pagamento={dadosPagamento}
                                itens={itens}
                                quantidades={quantidades}
                                total={total}
                            />
                        ) : (
                            <p className="text-sm text-muted-foreground bg-muted/50 px-4 py-2 rounded-lg">
                                Selecione um cliente para habilitar a geração do contrato.
                            </p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}