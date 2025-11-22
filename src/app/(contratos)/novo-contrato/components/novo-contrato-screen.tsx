// src/app/(contratos)/novo-contrato/components/novo-contrato-screen.tsx
'use client';

import { useEffect, useMemo, useState } from 'react';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

import { ListaItens } from './listar-itens';
import { ResumoTotal } from './resumo-total';
import { useItensLocacao, type ItemLocacao } from '../hook/use-Itens-locacao';
import {
    FormularioPagamento,
    type DadosPagamento,
} from './form-pagamento';
import { BotaoGerarContrato } from './gera-contrato';

// clientes – ainda mock, depois você liga na API
import {
    clientesMock,
    type Cliente,
} from '@/app/(clientes)/clientes/clientes-mock';

// itens reais da API /g_itens
import { useItens } from '@/app/(contratos)/itens/hooks/use-itens';

export function NovoContratoScreen() {
    const [clienteId, setClienteId] = useState<string>('');
    const [dadosPagamento, setDadosPagamento] = useState<DadosPagamento>({});

    // --------- ITENS DA API ----------
    const { itens: itensApi, loading: loadingItensApi } = useItens();

    // mapeia o modelo da API para o modelo de locação
    const itensBase: ItemLocacao[] = useMemo(
        () =>
            itensApi.map(it => ({
                id: String(it.id),
                nome: it.descricao,
                preco: it.valorDiaria ?? 0,
                icone: '🪑',
            })),
        [itensApi],
    );

    const {
        itens,
        quantidades,
        total,
        criarItem,          // ainda usamos para semear a lista a partir da API
        removerItem,
        atualizarQuantidade,
    } = useItensLocacao();

    // quando os itens da API chegarem, popula a lista de locação
    // apenas se ainda não houver itens (evita duplicar ao trocar de aba, etc.)
    useEffect(() => {
        if (itensBase.length && itens.length === 0) {
            itensBase.forEach(it => {
                criarItem({ nome: it.nome, preco: it.preco, icone: it.icone });
            });
        }
    }, [itensBase, itens, criarItem]);

    // --------- CLIENTE ----------
    const clienteSelecionado: Cliente | null = useMemo(
        () => clientesMock.find(c => c.id === clienteId) ?? null,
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
                                    {clientesMock.map(c => (
                                        <SelectItem key={c.id} value={c.id}>
                                            {c.nome} {c.telefone ? `- (${c.telefone})` : ''}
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
                                        {clienteSelecionado.bairroDescricao
                                            ? ` - ${clienteSelecionado.bairroDescricao}`
                                            : ''}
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

            {/* Itens da locação – APENAS itens da API + seleção/quantidade */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Itens da Locação</CardTitle>
                    <CardDescription>
                        {loadingItensApi
                            ? 'Carregando itens cadastrados na API...'
                            : 'Selecione a quantidade de cada item para este contrato.'}
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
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
