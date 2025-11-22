"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export type DadosPagamento = {
    forma?: string;
    status?: string;
    dataEntrega?: string;
    dataDevolucao?: string;
};

type Props = {
    valorInicial?: DadosPagamento;
    onChange?: (next: DadosPagamento) => void;
};

export function FormularioPagamento({ valorInicial, onChange }: Props) {
    const [dados, setDados] = useState<DadosPagamento>(valorInicial ?? {});

    const setCampo = <K extends keyof DadosPagamento>(k: K, v: DadosPagamento[K]) => {
        const next = { ...dados, [k]: v };
        setDados(next);
        onChange?.(next);
    };

    return (
        <div className="shadow-sm border-0 rounded-lg p-6 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <Label>Forma de Pagamento</Label>
                    <Input placeholder="PIX / Dinheiro / Cartão" className="h-12 rounded-2xl" value={dados.forma ?? ""} onChange={(e) => setCampo("forma", e.target.value)} />
                </div>

                <div>
                    <Label>Status do Pagamento</Label>
                    <Input placeholder="Pago / Pendente" className="h-12 rounded-2xl" value={dados.status ?? ""} onChange={(e) => setCampo("status", e.target.value)} />
                </div>

                <div>
                    <Label>Data de Entrega</Label>
                    <Input type="date" className="h-12 rounded-2xl" value={dados.dataEntrega ?? ""} onChange={(e) => setCampo("dataEntrega", e.target.value)} />
                </div>

                <div>
                    <Label>Data de Devolução</Label>
                    <Input type="date" className="h-12 rounded-2xl" value={dados.dataDevolucao ?? ""} onChange={(e) => setCampo("dataDevolucao", e.target.value)} />
                </div>
            </div>
        </div>
    );
}
