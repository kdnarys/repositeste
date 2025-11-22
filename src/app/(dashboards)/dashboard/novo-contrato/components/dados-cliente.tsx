"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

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

export function DadosClienteForm({ valorInicial, onChange }: Props) {
    const [dados, setDados] = useState<DadosCliente>(valorInicial ?? {});

    const setCampo = <K extends keyof DadosCliente>(k: K, v: DadosCliente[K]) => {
        const next = { ...dados, [k]: v };
        setDados(next);
        onChange?.(next);
    };

    return (
        <div className="shadow-sm border-0 rounded-lg p-6 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <Label htmlFor="nome">Nome Completo *</Label>
                    <Input id="nome" className="h-12 rounded-2xl" value={dados.nome ?? ""} onChange={(e) => setCampo("nome", e.target.value)} />
                </div>

                <div>
                    <Label htmlFor="cpf">CPF / RG</Label>
                    <Input id="cpf" className="h-12 rounded-2xl" value={dados.cpf ?? ""} onChange={(e) => setCampo("cpf", e.target.value)} />
                </div>

                <div>
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input id="telefone" className="h-12 rounded-2xl" value={dados.telefone ?? ""} onChange={(e) => setCampo("telefone", e.target.value)} />
                </div>

                <div>
                    <Label htmlFor="nascimento">Data de Nascimento</Label>
                    <Input id="nascimento" type="date" className="h-12 rounded-2xl" value={dados.nascimento ?? ""} onChange={(e) => setCampo("nascimento", e.target.value)} />
                </div>

                <div className="md:col-span-2">
                    <Label htmlFor="endereco">Endereço</Label>
                    <Input id="endereco" className="h-12 rounded-2xl" value={dados.endereco ?? ""} onChange={(e) => setCampo("endereco", e.target.value)} />
                </div>

                <div>
                    <Label htmlFor="bairro">Bairro</Label>
                    <Input id="bairro" className="h-12 rounded-2xl" value={dados.bairro ?? ""} onChange={(e) => setCampo("bairro", e.target.value)} />
                </div>

                <div>
                    <Label htmlFor="localEntrega">Local de Entrega</Label>
                    <Input id="localEntrega" className="h-12 rounded-2xl" value={dados.localEntrega ?? ""} onChange={(e) => setCampo("localEntrega", e.target.value)} />
                </div>

                <div className="md:col-span-2">
                    <Label htmlFor="observacoes">Observações</Label>
                    <Textarea id="observacoes" rows={3} className="rounded-2xl" value={dados.observacoes ?? ""} onChange={(e) => setCampo("observacoes", e.target.value)} />
                </div>
            </div>
        </div>
    );
}
