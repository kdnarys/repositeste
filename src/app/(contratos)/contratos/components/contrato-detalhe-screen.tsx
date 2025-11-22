"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Contrato } from "../contratos-mock";

type Props = {
    contrato: Contrato | null;
};

export function ContratoDetalheScreen({ contrato }: Props) {
    if (!contrato) {
        return (
            <div className="p-8">
                <p className="text-sm text-muted-foreground">Contrato não encontrado.</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 p-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="mb-2 text-4xl font-bold text-foreground">
                        Contrato #{contrato.numero}
                    </h1>
                    <p className="text-muted-foreground">Detalhes completos do contrato</p>
                </div>
                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        size="lg"
                        className="flex h-12 items-center rounded-2xl bg-transparent px-6"
                    >
                        <svg
                            className="mr-2 h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                            />
                        </svg>
                        Editar
                    </Button>
                    <Button
                        size="lg"
                        className="flex h-12 items-center rounded-2xl px-6"
                    >
                        <svg
                            className="mr-2 h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                            />
                        </svg>
                        Baixar PDF
                    </Button>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Content */}
                <div className="space-y-6 lg:col-span-2">
                    {/* Cliente */}
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Dados do Cliente</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="mb-1 text-sm text-muted-foreground">
                                        Nome Completo
                                    </p>
                                    <p className="font-semibold text-foreground">
                                        {contrato.cliente.nomeCompleto}
                                    </p>
                                </div>
                                <div>
                                    <p className="mb-1 text-sm text-muted-foreground">CPF</p>
                                    <p className="font-semibold text-foreground">
                                        {contrato.cliente.cpf}
                                    </p>
                                </div>
                                <div>
                                    <p className="mb-1 text-sm text-muted-foreground">Telefone</p>
                                    <p className="font-semibold text-foreground">
                                        {contrato.cliente.telefone}
                                    </p>
                                </div>
                                <div>
                                    <p className="mb-1 text-sm text-muted-foreground">
                                        Data de Nascimento
                                    </p>
                                    <p className="font-semibold text-foreground">
                                        {contrato.cliente.dataNascimento}
                                    </p>
                                </div>
                                <div className="col-span-2">
                                    <p className="mb-1 text-sm text-muted-foreground">Endereço</p>
                                    <p className="font-semibold text-foreground">
                                        {contrato.cliente.endereco}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Itens */}
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Itens da Locação</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {contrato.itens.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between rounded-2xl bg-muted/30 p-4"
                                    >
                                        <div>
                                            <p className="font-semibold text-foreground">
                                                {item.descricao}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {item.quantidade} ×{" "}
                                                {item.precoUnitario.toLocaleString("pt-BR", {
                                                    style: "currency",
                                                    currency: "BRL",
                                                })}
                                            </p>
                                        </div>
                                        <p className="font-bold text-foreground">
                                            {item.total.toLocaleString("pt-BR", {
                                                style: "currency",
                                                currency: "BRL",
                                            })}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 flex items-center justify-between border-t pt-6">
                                <p className="text-lg font-semibold text-foreground">Total</p>
                                <p className="text-3xl font-bold text-primary">
                                    {contrato.total.toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL",
                                    })}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Observações */}
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Observações</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-foreground">{contrato.observacoes}</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Status */}
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Status do Contrato</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <p className="mb-2 text-sm text-muted-foreground">Pagamento</p>
                                <Badge className="h-8 rounded-xl px-4">
                                    {contrato.pagamento.status === "pago"
                                        ? "Pago"
                                        : contrato.pagamento.status === "pendente"
                                            ? "Pendente"
                                            : "Atrasado"}
                                </Badge>
                            </div>
                            <div>
                                <p className="mb-2 text-sm text-muted-foreground">
                                    Forma de Pagamento
                                </p>
                                <p className="font-semibold text-foreground">
                                    {contrato.pagamento.forma}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Datas */}
                    <Card className="shadow-sm">
                        <CardHeader>
                            <CardTitle>Datas Importantes</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                                    <svg
                                        className="h-5 w-5 text-primary"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Entrega</p>
                                    <p className="font-semibold text-foreground">
                                        {contrato.datas.entrega}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/20">
                                    <svg
                                        className="h-5 w-5 text-secondary-foreground"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Devolução</p>
                                    <p className="font-semibold text-foreground">
                                        {contrato.datas.devolucao}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Criado em */}
                    <Card className="shadow-sm">
                        <CardContent className="pt-6">
                            <p className="mb-1 text-sm text-muted-foreground">
                                Contrato criado em
                            </p>
                            <p className="font-semibold text-foreground">
                                {contrato.datas.criadoEm}
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
