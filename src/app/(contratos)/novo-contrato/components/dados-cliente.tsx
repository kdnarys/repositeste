// src/app/(contratos)/novo-contrato/components/dados-cliente.tsx
"use client";

import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export type DadosCliente = {
    nome?: string;
    cpf?: string;
    telefone?: string;
    nascimento?: string;
    endereco?: string;
    bairro?: string;
    localEntrega?: string;
    observacoes?: string;
};

type Props = {
    valorInicial?: DadosCliente;
    onChange?: (next: DadosCliente) => void;
};

// --- helpers de máscara ---
function formatCpf(value: string): string {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (!digits) return "";

    const p1 = digits.slice(0, 3);
    const p2 = digits.slice(3, 6);
    const p3 = digits.slice(6, 9);
    const p4 = digits.slice(9, 11);

    let result = p1;
    if (p2) result += "." + p2;
    if (p3) result += "." + p3;
    if (p4) result += "-" + p4;
    return result;
}

function formatTelefone(value: string): string {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (!digits) return "";

    const ddd = digits.slice(0, 2);
    let rest = digits.slice(2);

    if (!rest) return `(${ddd}`;

    if (rest.length <= 4) {
        return `(${ddd}) ${rest}`;
    }

    if (digits.length <= 10) {
        // fixo: (99) 9999-9999
        return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
    }

    // celular: (99) 99999-9999
    return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`;
}

export function DadosClienteForm({ valorInicial, onChange }: Props) {
    const [dados, setDados] = useState<DadosCliente>(valorInicial ?? {});

    // se o pai mandar um novo valorInicial, sincroniza
    useEffect(() => {
        setDados(valorInicial ?? {});
    }, [valorInicial]);

    const setCampo = <K extends keyof DadosCliente>(k: K, v: DadosCliente[K]) => {
        const next = { ...dados, [k]: v };
        setDados(next);
        onChange?.(next);
    };

    return (
        <div className="rounded-lg border-0 bg-white p-6 shadow-sm">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                    <Label htmlFor="nome">Nome Completo *</Label>
                    <Input
                        id="nome"
                        className="h-12 rounded-2xl"
                        value={dados.nome ?? ""}
                        onChange={(e) => setCampo("nome", e.target.value)}
                    />
                </div>

                <div>
                    <Label htmlFor="cpf">CPF / RG</Label>
                    <Input
                        id="cpf"
                        className="h-12 rounded-2xl"
                        value={dados.cpf ?? ""}
                        onChange={(e) => setCampo("cpf", formatCpf(e.target.value))}
                    />
                </div>

                <div>
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input
                        id="telefone"
                        className="h-12 rounded-2xl"
                        value={dados.telefone ?? ""}
                        onChange={(e) =>
                            setCampo("telefone", formatTelefone(e.target.value))
                        }
                    />
                </div>

                <div>
                    <Label htmlFor="nascimento">Data de Nascimento</Label>
                    <Input
                        id="nascimento"
                        type="date"
                        className="h-12 rounded-2xl"
                        value={dados.nascimento ?? ""}
                        onChange={(e) => setCampo("nascimento", e.target.value)}
                    />
                </div>

                <div className="md:col-span-2">
                    <Label htmlFor="endereco">Endereço</Label>
                    <Input
                        id="endereco"
                        className="h-12 rounded-2xl"
                        value={dados.endereco ?? ""}
                        onChange={(e) => setCampo("endereco", e.target.value)}
                    />
                </div>

                <div>
                    <Label htmlFor="bairro">Bairro</Label>
                    <Input
                        id="bairro"
                        className="h-12 rounded-2xl"
                        value={dados.bairro ?? ""}
                        onChange={(e) => setCampo("bairro", e.target.value)}
                    />
                </div>

                <div>
                    <Label htmlFor="localEntrega">Local de Entrega</Label>
                    <Input
                        id="localEntrega"
                        className="h-12 rounded-2xl"
                        value={dados.localEntrega ?? ""}
                        onChange={(e) => setCampo("localEntrega", e.target.value)}
                    />
                </div>

                <div className="md:col-span-2">
                    <Label htmlFor="observacoes">Observações</Label>
                    <Textarea
                        id="observacoes"
                        rows={3}
                        className="rounded-2xl"
                        value={dados.observacoes ?? ""}
                        onChange={(e) => setCampo("observacoes", e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
}
