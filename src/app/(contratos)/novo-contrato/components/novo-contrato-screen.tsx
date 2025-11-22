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

import { FormCriarItem } from "./form-criar-item";
import { ListaItens } from "./listar-itens";
import { ResumoTotal } from "./resumo-total";
import { useItensLocacao } from "../hook/use-Itens-locacao";
import {
    FormularioPagamento,
    type DadosPagamento,
} from "./form-pagamento";
import { BotaoGerarContrato } from "./gera-contrato";

import {
    clientesMock,
    type Cliente,
} from "@/app/(clientes)/clientes/clientes-mock";

export function NovoContratoScreen() {
    const {
        itens,
        quantidades,
        total,
        criarItem,
        removerItem,
        atualizarQuantidade,
        restaurarPadrao,
    } = useItensLocacao();

    const [clienteId, setClienteId] = useState<string>("");
    const [dadosPagamento, setDadosPagamento] = useState<DadosPagamento>({});

    const clienteSelecionado: Cliente | null = useMemo(
        () => clientesMock.find((c) => c.id === clienteId) ?? null,
        [clienteId],
    );

    return (
        <div className="space-y-8 p-8">
            {/* Header */}
            <div>
                <h1 className="mb-2 text-4xl font-bold">Novo Contrato de Locação</h1>
                <p className="text-muted-foreground">
                    Selecione um cliente, escolha os itens e gere um contrato mock
                </p>
            </div>

            {/* Seleção de Cliente */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Cliente</CardTitle>
                    <CardDescription>
                        Selecione um cliente já cadastrado para vincular ao contrato.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <Label className="mb-1 block text-sm font-medium text-muted-foreground">
                                Cliente
                            </Label>

                            <Select value={clienteId} onValueChange={setClienteId}>
                                <SelectTrigger className="h-12 w-full rounded-2xl">
                                    <SelectValue placeholder="Selecione um cliente..." />
                                </SelectTrigger>

                                <SelectContent>
                                    {clientesMock.map((c) => (
                                        <SelectItem key={c.id} value={c.id}>
                                            {c.nome} {c.telefone ? `- (${c.telefone})` : ""}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {clienteSelecionado && (
                            <div className="rounded-2xl border bg-muted/40 p-4 text-sm">
                                <p className="font-semibold text-foreground">
                                    {clienteSelecionado.nome}
                                </p>
                                {clienteSelecionado.cpf && (
                                    <p className="text-muted-foreground">
                                        CPF: {clienteSelecionado.cpf}
                                    </p>
                                )}
                                {clienteSelecionado.telefone && (
                                    <p className="text-muted-foreground">
                                        Telefone: {clienteSelecionado.telefone}
                                    </p>
                                )}
                                {clienteSelecionado.endereco && (
                                    <p className="text-muted-foreground">
                                        Endereço: {clienteSelecionado.endereco}
                                        {clienteSelecionado.bairro
                                            ? ` - ${clienteSelecionado.bairro}`
                                            : ""}
                                    </p>
                                )}
                                {clienteSelecionado.localEntrega && (
                                    <p className="text-muted-foreground">
                                        Local de Entrega: {clienteSelecionado.localEntrega}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Itens da locação */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Itens da Locação</CardTitle>
                    <CardDescription>Gerencie, crie e selecione itens</CardDescription>
                </CardHeader>

                <CardContent>
                    <FormCriarItem
                        onCriar={criarItem}
                        onRestaurarPadrao={restaurarPadrao}
                    />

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

                    <div className="mt-4">
                        {clienteSelecionado ? (
                            <BotaoGerarContrato
                                cliente={clienteSelecionado}
                                pagamento={dadosPagamento}
                                itens={itens}
                                quantidades={quantidades}
                                total={total}
                            />
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                Selecione um cliente para gerar o contrato.
                            </p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
