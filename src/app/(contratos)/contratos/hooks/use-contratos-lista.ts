// src/app/(contratos)/contratos/hooks/use-contratos-lista.ts
'use client';

import { useEffect, useState } from 'react';
import {
    fetchContratosLista,
    type ContratoListItem,
} from '@/services/contratos';

export function useContratosLista() {
    const [contratos, setContratos] = useState<ContratoListItem[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const carregar = async () => {
            try {
                setLoading(true);
                const lista = await fetchContratosLista();
                setContratos(lista);
            } catch (err) {
                console.error('Erro ao buscar contratos', err);
                // aqui depois dá pra plugar o toastError
            } finally {
                setLoading(false);
            }
        };

        void carregar();
    }, []);

    return { contratos, loading };
}
