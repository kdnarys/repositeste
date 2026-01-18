// src/app/(contratos)/novo-contrato/hook/use-Itens-locacao.ts
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

export type ItemLocacao = {
    id: string;
    nome: string;
    preco: number;
    icone?: string;
};

export type CriarItemInput = {
    nome: string;
    preco: number;
    icone?: string;
};

function gerarId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    return String(Date.now() + Math.random());
}

export function useItensLocacao(baseItens: ItemLocacao[] = []) {
    const [itens, setItens] = useState<ItemLocacao[]>([]);
    const [quantidades, setQuantidades] = useState<Record<string, number>>({});

    // carrega os itens vindos da API apenas uma vez,
    // quando ainda não existe nada no estado
    useEffect(() => {
        if (!itens.length && baseItens.length) {
            setItens(baseItens);
        }
    }, [baseItens, itens.length]);

    const criarItem = useCallback((dados: CriarItemInput): ItemLocacao => {
        const novo: ItemLocacao = {
            id: gerarId(),
            nome: dados.nome,
            preco: dados.preco,
            icone: dados.icone,
        };

        setItens(prev => [...prev, novo]);
        return novo;
    }, []);

    const removerItem = useCallback((id: string) => {
        setItens(prev => prev.filter(it => it.id !== id));

        setQuantidades(prev => {
            const clone = { ...prev };
            delete clone[id];
            return clone;
        });
    }, []);

    const atualizarQuantidade = useCallback((id: string, delta: number) => {
        setQuantidades(prev => {
            const atual = prev[id] ?? 0;
            const novo = Math.max(0, atual + delta);
            return { ...prev, [id]: novo };
        });
    }, []);

    const restaurarPadrao = useCallback(() => {
        // “padrão” agora é o snapshot vindo da API
        setItens(baseItens);
        setQuantidades({});
    }, [baseItens]);

    const total = useMemo(
        () =>
            itens.reduce((acc, item) => {
                const qtd = quantidades[item.id] ?? 0;
                return acc + qtd * item.preco;
            }, 0),
        [itens, quantidades],
    );

    return {
        itens,
        quantidades,
        total,
        criarItem,
        removerItem,
        atualizarQuantidade,
        restaurarPadrao,
    };
}
