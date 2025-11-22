// src/app/(contratos)/novo-contrato/components/gera-contrato.tsx
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

import type { Cliente } from '@/services/clientes';
import type { ItemLocacao } from '../hook/use-Itens-locacao';
import type { DadosPagamento } from './form-pagamento';
import { createContrato } from '@/services/contratos';

type Props = {
    cliente: Cliente;
    pagamento: DadosPagamento;
    itens: ItemLocacao[];
    quantidades: Record<string, number>;
    total: number;
};

export function BotaoGerarContrato({
    cliente,
    pagamento,
    itens,
    quantidades,
    total,
}: Props) {
    const [loading, setLoading] = useState(false);

    const handleGerarContrato = async () => {
        if (!cliente?.id) {
            alert('Selecione um cliente antes de gerar o contrato.');
            return;
        }

        // validações básicas de datas (campo obrigatório pro contrato)
        if (!pagamento.dataEntrega || !pagamento.dataDevolucao) {
            alert('Informe data de entrega e data de devolução.');
            return;
        }

        // validações básicas de forma/status (se o backend exigir)
        if (!pagamento.formaPagamentoId || !pagamento.statusPagamentoId) {
            alert('Selecione forma de pagamento e status do pagamento.');
            return;
        }

        // monta itens selecionados (somente com quantidade > 0)
        const itensSelecionados = itens
            .map(it => {
                const qtd = quantidades[it.id] ?? 0;
                if (qtd <= 0) return null;

                return {
                    g_item_id: Number(it.id), // id real do item na API
                    quantidade: qtd,
                };
            })
            .filter(
                (x): x is { g_item_id: number; quantidade: number } => x !== null,
            );

        if (!itensSelecionados.length) {
            alert('Selecione pelo menos 1 item com quantidade maior que 0.');
            return;
        }

        try {
            setLoading(true);

            // só pra depurar caso ainda venha 422
            console.log('Payload contrato ->', {
                g_cliente_id: Number(cliente.id),
                g_status_pagamento_id: pagamento.statusPagamentoId,
                g_forma_pagamento_id: pagamento.formaPagamentoId,
                data_entrega: pagamento.dataEntrega,
                data_devolucao: pagamento.dataDevolucao,
                observacoes: pagamento.observacoes,
                itens: itensSelecionados,
            });

            const contratoCriado = await createContrato({
                g_cliente_id: Number(cliente.id),
                g_status_pagamento_id: pagamento.statusPagamentoId,
                g_forma_pagamento_id: pagamento.formaPagamentoId,
                data_entrega: pagamento.dataEntrega!,
                data_devolucao: pagamento.dataDevolucao!,
                observacoes: pagamento.observacoes,
                itens: itensSelecionados,
            });

            console.log('Contrato criado na API:', contratoCriado);
            alert(
                `Contrato #${contratoCriado.id} criado com sucesso para ${contratoCriado.g_cliente.nome}.\nValor total (mock): R$ ${total.toFixed(
                    2,
                )}`,
            );

            // aqui no futuro:
            // - redirecionar pra /contratos/:id
            // - limpar estado da tela, etc.
        } catch (err) {
            console.error('Erro ao criar contrato', err);
            alert('Erro ao criar contrato. Veja o console para detalhes.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button
            type="button"
            onClick={handleGerarContrato}
            disabled={loading}
            className="mt-2"
        >
            {loading ? 'Salvando contrato...' : 'Gerar contrato na API'}
        </Button>
    );
}
