// src/app/(clientes)/clientes/page.tsx
"use client";

import { useState } from "react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import {
    DadosClienteForm,
    type DadosCliente,
} from "@/app/(contratos)/novo-contrato/components/dados-cliente";
import { clientesMock, type Cliente } from "./clientes-mock";

function mapFormToCliente(dados: DadosCliente): Cliente {
    return {
        id: Date.now().toString(36),
        nome: dados.nome?.trim() || "Cliente sem nome",
        cpf: dados.cpf?.trim(),
        telefone: dados.telefone?.trim(),
        nascimento: dados.nascimento,
        endereco: dados.endereco,
        bairro: dados.bairro,
        localEntrega: dados.localEntrega,
        observacoes: dados.observacoes,
    };
}

function validarCliente(dados: DadosCliente): string | null {
    if (!dados.nome || !dados.nome.trim()) {
        return "Nome é obrigatório.";
    }

    if (dados.cpf) {
        const digits = dados.cpf.replace(/\D/g, "");
        if (digits.length !== 11) {
            return "CPF deve ter 11 dígitos.";
        }
    }

    if (dados.telefone) {
        const digits = dados.telefone.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 11) {
            return "Telefone deve ter 10 ou 11 dígitos.";
        }
    }

    return null;
}

export default function ClientesPage() {
    const [clientes, setClientes] = useState<Cliente[]>(clientesMock);
    const [dadosForm, setDadosForm] = useState<DadosCliente>({});

    const limpar = () => setDadosForm({});

    const salvar = () => {
        const erro = validarCliente(dadosForm);
        if (erro) {
            alert(erro);
            return;
        }

        const novo = mapFormToCliente(dadosForm);

        setClientes((prev) => [...prev, novo]);
        console.log("Cliente salvo (mock):", novo);

        // limpa formulário pra cadastrar outro
        setDadosForm({});
    };

    return (
        <div className="space-y-8 p-8">
            <div>
                <h1 className="mb-2 text-4xl font-bold">Clientes</h1>
                <p className="text-muted-foreground">
                    Gerencie os dados dos clientes independentes dos contratos.
                </p>
            </div>

            {/* Formulário */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Cadastro de Cliente</CardTitle>
                    <CardDescription>
                        Use este formulário para criar ou atualizar um cliente.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <DadosClienteForm valorInicial={dadosForm} onChange={setDadosForm} />

                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="outline" onClick={limpar}>
                            Limpar
                        </Button>

                        <Button onClick={salvar}>Salvar Cliente</Button>
                    </div>
                </CardContent>
            </Card>

            {/* Listagem de clientes cadastrados (mock + novos) */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Clientes cadastrados (mock)</CardTitle>
                    <CardDescription>
                        Lista simples apenas para visualização local.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {clientes.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            Nenhum cliente cadastrado ainda.
                        </p>
                    ) : (
                        <div className="space-y-2">
                            {clientes.map((c) => (
                                <div
                                    key={c.id}
                                    className="flex items-center justify-between rounded-2xl border bg-muted/30 px-4 py-3 text-sm"
                                >
                                    <div>
                                        <p className="font-semibold text-foreground">{c.nome}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {c.telefone || "sem telefone"}
                                            {c.cpf ? ` • CPF ${c.cpf}` : ""}
                                        </p>
                                    </div>
                                    {c.bairro || c.localEntrega ? (
                                        <p className="text-xs text-muted-foreground text-right">
                                            {c.bairro}
                                            {c.localEntrega ? ` • ${c.localEntrega}` : ""}
                                        </p>
                                    ) : null}
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
