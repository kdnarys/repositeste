// src/app/(contratos)/novo-contrato/components/gera-contrato.tsx
'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';

import type { Cliente } from '@/services/clientes';
import type { ItemLocacao } from '../hook/use-Itens-locacao';
import type { DadosPagamento } from './form-pagamento';
import { createContrato } from '@/services/contratos';

// ✅ seus helpers SweetAlert2
import { useToast } from '@/hooks/use-toast';
import ConfirmDialog from '@/components/sweetalert2/confirm-dialog';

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
    const [showConfirm, setShowConfirm] = useState(false);

    const { toastSuccess, toastError, toastWarning } = useToast();

    const montarItensSelecionados = useCallback(() => {
        return itens
            .map(it => {
                const qtd = quantidades[it.id] ?? 0;
                if (qtd <= 0) return null;

                return {
                    g_item_id: Number(it.id), // id REAL do item (já vem da API, vou ajustar no screen)
                    quantidade: qtd,
                };
            })
            .filter(
                (x): x is { g_item_id: number; quantidade: number } => x !== null,
            );
    }, [itens, quantidades]);

    const validarAntes = useCallback(() => {
        if (!cliente?.id) {
            toastWarning({
                title: 'Selecione um cliente antes de gerar o contrato.',
                position: 'center',
            });
            return false;
        }

        if (!pagamento.dataEntrega || !pagamento.dataDevolucao) {
            toastWarning({
                title: 'Informe data de entrega e data de devolução.',
                position: 'center',
            });
            return false;
        }

        if (!pagamento.formaPagamentoId || !pagamento.statusPagamentoId) {
            toastWarning({
                title: 'Selecione forma de pagamento e status do pagamento.',
                position: 'center',
            });
            return false;
        }

        const itensSelecionados = montarItensSelecionados();
        if (!itensSelecionados.length) {
            toastWarning({
                title: 'Selecione pelo menos 1 item com quantidade maior que 0.',
                position: 'center',
            });
            return false;
        }

        return true;
    }, [cliente?.id, pagamento, montarItensSelecionados, toastWarning]);

    // chamado quando CONFIRMA no SweetAlert (ConfirmDialog)
    const handleConfirmGerar = useCallback(async () => {
        const itensSelecionados = montarItensSelecionados();

        try {
            setLoading(true);

            const contratoCriado = await createContrato({
                g_cliente_id: Number(cliente.id),
                g_status_pagamento_id: pagamento.statusPagamentoId!,
                g_forma_pagamento_id: pagamento.formaPagamentoId!,
                data_entrega: pagamento.dataEntrega!,
                data_devolucao: pagamento.dataDevolucao!,
                observacoes: pagamento.observacoes,
                itens: itensSelecionados,
            });

            toastSuccess({
                title: `Contrato #${contratoCriado.id} criado com sucesso para ${contratoCriado.g_cliente.nome}. Valor total : R$ ${total.toFixed(
                    2,
                )}`,
                position: 'top-end',
                timer: 4000,
            });

            // aqui no futuro: redirect / limpar estado / etc
        } catch (err) {
            console.error('Erro ao criar contrato', err);
            toastError({
                title: 'Erro ao criar contrato. Veja o console para detalhes.',
                position: 'top-end',
            });
        } finally {
            setLoading(false);
            setShowConfirm(false);
        }
    }, [
        cliente.id,
        pagamento,
        montarItensSelecionados,
        total,
        toastSuccess,
        toastError,
    ]);

    // clique no botão principal → valida e abre o SweetAlert de confirmação
    const handleClick = () => {
        if (!validarAntes()) return;
        setShowConfirm(true);
    };

    return (
        <>
            {/* SweetAlert2 de confirmação central (modal cheio) */}
            <ConfirmDialog
                open={showConfirm}
                title="Gerar contrato?"
                text="Confirma a criação deste contrato de locação com os dados informados?"
                icon="question"
                confirmButtonText={loading ? 'Salvando...' : 'Sim, gerar contrato'}
                cancelButtonText="Cancelar"
                confirmButtonColor="#2B77C0"
                cancelButtonColor="#C62E2E"
                onConfirm={handleConfirmGerar}
                onCancel={() => setShowConfirm(false)}
                isPending={loading}
            />

            <Button
                type="button"
                onClick={handleClick}
                disabled={loading}
                className="mt-2"
            >
                {loading ? 'Salvando contrato...' : 'Gerar contrato na API'}
            </Button>
        </>
    );
}
