// src/app/(contratos)/itens/hooks/use-itens.ts
'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchItens, createItem, type Item, type CreateItemPayload } from '@/services/itens';

export function useItens() {
    const [itens, setItens] = useState<Item[]>([]);
    const [loading, setLoading] = useState(false);
    const [creating, setCreating] = useState(false);

    const carregar = useCallback(async () => {
        try {
            setLoading(true);
            const lista = await fetchItens();
            setItens(lista);
        } catch (err) {
            console.error('Erro ao carregar itens', err);
            alert('Erro ao carregar itens. Veja o console.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void carregar();
    }, [carregar]);

    const handleCreate = useCallback(
        async (payload: CreateItemPayload) => {
            try {
                setCreating(true);
                const created = await createItem(payload);
                setItens(prev => [created, ...prev]);
                return created;
            } catch (err) {
                console.error('Erro ao criar item', err);
                alert('Erro ao salvar item. Veja o console.');
                throw err;
            } finally {
                setCreating(false);
            }
        },
        [],
    );

    return {
        itens,
        loading,
        creating,
        reload: carregar,
        create: handleCreate,
    };
}
