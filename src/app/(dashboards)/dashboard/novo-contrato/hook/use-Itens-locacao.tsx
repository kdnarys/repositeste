"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

export type ItemLocacao = {
    id: string;
    nome: string;
    preco: number;
    icone?: string;
};

const ITENS_PADRAO: ItemLocacao[] = [
    { id: "mesa", nome: "Mesa", preco: 50, icone: "🪑" },
    { id: "cadeira-sem", nome: "Cadeira sem apoio", preco: 15, icone: "🪑" },
    { id: "cadeira-com", nome: "Cadeira com apoio", preco: 20, icone: "🪑" },
    { id: "geleira", nome: "Geleira 360L", preco: 80, icone: "❄️" },
    { id: "tampao", nome: "Tampão redondo (6 lugares)", preco: 35, icone: "⭕" },
    { id: "toalha", nome: "Toalha Oxford", preco: 25, icone: "🧺" },
];

const STORAGE_KEY = "itens_locacao_v1";

// util
function carregarItens(): ItemLocacao[] {
    try {
        if (typeof window === "undefined") return ITENS_PADRAO.slice();
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return ITENS_PADRAO.slice();
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return ITENS_PADRAO.slice();
        return parsed as ItemLocacao[];
    } catch {
        return ITENS_PADRAO.slice();
    }
}

function salvarItens(itens: ItemLocacao[]) {
    try {
        if (typeof window !== "undefined") {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
        }
    } catch { }
}

export function useItensLocacao() {
    const [itens, setItens] = useState<ItemLocacao[]>(() => carregarItens());
    const [quantidades, setQuantidades] = useState<Record<string, number>>({});

    // escuta localStorage externo (caso outra aba mude)
    useEffect(() => {
        const listener = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY) {
                setItens(carregarItens());
            }
        };
        window.addEventListener("storage", listener);
        return () => window.removeEventListener("storage", listener);
    }, []);

    // criar item
    const criarItem = useCallback(
        (dados: { nome: string; preco: number; icone?: string }) => {
            const nome = dados.nome.trim();
            const preco = Number(dados.preco);

            if (!nome) throw new Error("Nome é obrigatório");
            if (preco <= 0) throw new Error("Preço deve ser maior que zero");

            const id =
                Date.now().toString(36) +
                "-" +
                Math.random().toString(36).substring(2, 6);

            const novoItem: ItemLocacao = {
                id,
                nome,
                preco,
                icone: dados.icone?.trim() || undefined,
            };

            const atualizado = [...itens, novoItem];
            setItens(atualizado);
            salvarItens(atualizado);

            setQuantidades((prev) => ({ ...prev, [id]: 1 }));
            return novoItem;
        },
        [itens]
    );

    // remover item
    const removerItem = useCallback(
        (id: string) => {
            const filtrado = itens.filter((i) => i.id !== id);
            setItens(filtrado);
            salvarItens(filtrado);
            setQuantidades((prev) => {
                const clone = { ...prev };
                delete clone[id];
                return clone;
            });
        },
        [itens]
    );

    // resetar tudo para padrão
    const restaurarPadrao = useCallback(() => {
        salvarItens(ITENS_PADRAO);
        setItens(ITENS_PADRAO);
        setQuantidades({});
    }, []);

    // atualizar quantidade
    const atualizarQuantidade = useCallback((id: string, delta: number) => {
        setQuantidades((prev) => {
            const atual = prev[id] || 0;
            const novo = Math.max(0, atual + delta);
            return { ...prev, [id]: novo };
        });
    }, []);

    // calcular total
    const total = useMemo(() => {
        return itens.reduce((soma, item) => {
            const q = quantidades[item.id] || 0;
            return soma + q * item.preco;
        }, 0);
    }, [itens, quantidades]);

    return {
        itens,
        quantidades,
        total,

        criarItem,
        removerItem,
        restaurarPadrao,
        atualizarQuantidade,
    };
}
