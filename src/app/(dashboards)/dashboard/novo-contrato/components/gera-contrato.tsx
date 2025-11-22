"use client";

import { Button } from "@/components/ui/button";
import type { DadosCliente } from "./dados-cliente";
import type { DadosPagamento } from "./form-pagamento";
import type { ItemLocacao } from "../hook/use-Itens-locacao";

type Props = {
    cliente: DadosCliente;
    pagamento: DadosPagamento;
    itens: ItemLocacao[];
    quantidades: Record<string, number>;
    total: number;
    onGerado?: (payload: any) => void;
};

export function BotaoGerarContrato({ cliente, pagamento, itens, quantidades, total, onGerado }: Props) {
    const gerar = () => {
        const itemsSelecionados = Object.entries(quantidades)
            .map(([id, qty]) => {
                const it = itens.find((i) => i.id === id);
                return it ? { id, nome: it.nome, preco: it.preco, quantidade: qty } : null;
            })
            .filter(Boolean) as Array<{ id: string; nome: string; preco: number; quantidade: number }>;

        if (itemsSelecionados.length === 0) {
            alert("Adicione ao menos um item ao contrato.");
            return;
        }

        if (!cliente || !cliente.nome) {
            if (!confirm("Cliente sem nome preenchido. Continuar mesmo assim?")) return;
        }

        const payload = {
            id: `rascunho-${Date.now()}`,
            cliente,
            pagamento,
            itens: itemsSelecionados,
            total,
            criadoEm: new Date().toISOString(),
        };

        try {
            localStorage.setItem("ultimoContratoGerado", JSON.stringify(payload));
        } catch {
            // ignore
        }

        console.log("Contrato gerado (mock):", payload);
        alert("Contrato gerado (mock). Veja console / localStorage (chave 'ultimoContratoGerado').");
        onGerado?.(payload);
    };

    return (
        <Button size="lg" className="w-full h-14 rounded-2xl text-lg font-semibold" onClick={gerar}>
            Gerar Contrato de Locação
        </Button>
    );
}
