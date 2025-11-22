// src/app/(contratos)/novo-contrato/components/form-pagamento.tsx
'use client';

import { useEffect, useState } from 'react';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import {
    fetchFormasPagamento,
    fetchStatusPagamentos,
    type FormaPagamento,
    type StatusPagamento,
} from '@/services/pagamentos';

export type DadosPagamento = {
    formaPagamentoId?: number;
    statusPagamentoId?: number;
    dataEntrega?: string;    // 'YYYY-MM-DD'
    dataDevolucao?: string;  // 'YYYY-MM-DD'
    observacoes?: string;
};

type Props = {
    valorInicial: Partial<DadosPagamento>;
    onChange: (dados: DadosPagamento) => void;
};

export function FormularioPagamento({ valorInicial, onChange }: Props) {
    const [dados, setDados] = useState<DadosPagamento>({
        formaPagamentoId: valorInicial.formaPagamentoId,
        statusPagamentoId: valorInicial.statusPagamentoId,
        dataEntrega: valorInicial.dataEntrega ?? '',
        dataDevolucao: valorInicial.dataDevolucao ?? '',
        observacoes: valorInicial.observacoes ?? '',
    });

    const [formas, setFormas] = useState<FormaPagamento[]>([]);
    const [statusList, setStatusList] = useState<StatusPagamento[]>([]);
    const [loading, setLoading] = useState(false);

    // carrega opções (forma + status) da API
    useEffect(() => {
        const carregar = async () => {
            try {
                setLoading(true);
                const [formasApi, statusApi] = await Promise.all([
                    fetchFormasPagamento(),
                    fetchStatusPagamentos(),
                ]);

                setFormas(formasApi);
                setStatusList(statusApi);

                // se não tiver nada selecionado, você pode setar default 1/primeiro
                if (!valorInicial.formaPagamentoId && formasApi[0]) {
                    setDados(prev => ({
                        ...prev,
                        formaPagamentoId: prev.formaPagamentoId ?? formasApi[0].id,
                    }));
                }

                if (!valorInicial.statusPagamentoId && statusApi[0]) {
                    setDados(prev => ({
                        ...prev,
                        statusPagamentoId: prev.statusPagamentoId ?? statusApi[0].id,
                    }));
                }
            } catch (err) {
                console.error('Erro ao carregar opções de pagamento', err);
                alert('Erro ao carregar opções de pagamento. Veja o console.');
            } finally {
                setLoading(false);
            }
        };

        void carregar();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // propaga para o pai sempre que algo mudar
    useEffect(() => {
        onChange(dados);
    }, [dados, onChange]);

    const setField = <K extends keyof DadosPagamento>(
        field: K,
        value: DadosPagamento[K],
    ) => {
        setDados(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="grid gap-4 md:grid-cols-2">
            {/* Forma de pagamento */}
            <div className="space-y-2">
                <Label>Forma de pagamento</Label>
                <Select
                    disabled={loading || !formas.length}
                    value={dados.formaPagamentoId ? String(dados.formaPagamentoId) : ''}
                    onValueChange={value => setField('formaPagamentoId', Number(value))}
                >
                    <SelectTrigger className="h-12 rounded-2xl">
                        <SelectValue
                            placeholder={
                                loading ? 'Carregando...' : 'Selecione a forma de pagamento'
                            }
                        />
                    </SelectTrigger>
                    <SelectContent>
                        {formas.map(fp => (
                            <SelectItem key={fp.id} value={String(fp.id)}>
                                {fp.descricao}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Status de pagamento */}
            <div className="space-y-2">
                <Label>Status do pagamento</Label>
                <Select
                    disabled={loading || !statusList.length}
                    value={dados.statusPagamentoId ? String(dados.statusPagamentoId) : ''}
                    onValueChange={value => setField('statusPagamentoId', Number(value))}
                >
                    <SelectTrigger className="h-12 rounded-2xl">
                        <SelectValue
                            placeholder={
                                loading ? 'Carregando...' : 'Selecione o status do pagamento'
                            }
                        />
                    </SelectTrigger>
                    <SelectContent>
                        {statusList.map(st => (
                            <SelectItem key={st.id} value={String(st.id)}>
                                {st.descricao}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Datas */}
            <div className="space-y-2">
                <Label htmlFor="data-entrega">Data de entrega</Label>
                <Input
                    id="data-entrega"
                    type="date"
                    value={dados.dataEntrega ?? ''}
                    onChange={e => setField('dataEntrega', e.target.value)}
                    className="h-12 rounded-2xl"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="data-devolucao">Data de devolução</Label>
                <Input
                    id="data-devolucao"
                    type="date"
                    value={dados.dataDevolucao ?? ''}
                    onChange={e => setField('dataDevolucao', e.target.value)}
                    className="h-12 rounded-2xl"
                />
            </div>

            {/* Observações */}
            <div className="md:col-span-2 space-y-2">
                <Label htmlFor="observacoes">Observações</Label>
                <Textarea
                    id="observacoes"
                    value={dados.observacoes ?? ''}
                    onChange={e => setField('observacoes', e.target.value)}
                    rows={3}
                    className="rounded-2xl"
                    placeholder="Opcional: informações adicionais sobre o contrato"
                />
            </div>
        </div>
    );
}
