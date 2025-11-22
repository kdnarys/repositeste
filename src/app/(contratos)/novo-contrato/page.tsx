"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FormCriarItem } from "./components/form-criar-item";
import { ListaItens } from "./components/listar-itens";
import { ResumoTotal } from "./components/resumo-total";
import { useItensLocacao } from "./hook/use-Itens-locacao";
import { DadosClienteForm } from "./components/dados-cliente";
import { FormularioPagamento } from "./components/form-pagamento";
import { BotaoGerarContrato } from "./components/gera-contrato";
import { useState } from "react";

export default function NovoContratoPage() {
    const { itens, quantidades, total, criarItem, removerItem, atualizarQuantidade, restaurarPadrao } = useItensLocacao();

    // estados de cliente e pagamento (mantidos aqui e passados para componentes)
    const [dadosCliente, setDadosCliente] = useState({});
    const [dadosPagamento, setDadosPagamento] = useState({});

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-4xl font-bold mb-2">Novo Contrato de Locação</h1>
                <p className="text-muted-foreground">Gerencie os itens e gere um contrato mock</p>
            </div>

            {/* Dados do Cliente */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Dados do Cliente</CardTitle>
                    <CardDescription>Informações do cliente para este contrato</CardDescription>
                </CardHeader>
                <CardContent>
                    <DadosClienteForm valorInicial={{}} onChange={(v) => setDadosCliente(v)} />
                </CardContent>
            </Card>

            {/* Itens */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Itens da Locação</CardTitle>
                    <CardDescription>Gerencie, crie e selecione itens</CardDescription>
                </CardHeader>

                <CardContent>
                    <FormCriarItem onCriar={criarItem} onRestaurarPadrao={restaurarPadrao} />

                    <ListaItens itens={itens} quantidades={quantidades} onAtualizarQuantidade={atualizarQuantidade} onRemoverItem={removerItem} />

                    <ResumoTotal total={total} />
                </CardContent>
            </Card>

            {/* Pagamento e finalização */}
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Pagamento e Datas</CardTitle>
                    <CardDescription>Informações de pagamento e agendamento</CardDescription>
                </CardHeader>

                <CardContent>
                    <FormularioPagamento valorInicial={{}} onChange={(v) => setDadosPagamento(v)} />

                    <div className="mt-4">
                        <BotaoGerarContrato
                            cliente={dadosCliente}
                            pagamento={dadosPagamento}
                            itens={itens}
                            quantidades={quantidades}
                            total={total}
                            onGerado={() => {
                                // ação opcional após gerar: por exemplo, limpar formulário ou redirecionar
                            }}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
