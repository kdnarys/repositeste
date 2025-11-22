// src/app/(clientes)/clientes/hooks/use-clientes.ts
"use client";

import { useCallback, useEffect, useState } from "react";

import {
    fetchClientes,
    createCliente,
    type Cliente,
    type CreateClientePayload,
} from "@/services/clientes";

export function useClientes() {
    const [clientes, setClientes] = useState<Cliente[]>([]);
    const [loadingList, setLoadingList] = useState(false);
    const [creating, setCreating] = useState(false);

    const carregar = useCallback(async () => {
        try {
            setLoadingList(true);
            const lista = await fetchClientes();
            setClientes(lista);
        } catch (err) {
            console.error("Erro ao carregar clientes", err);
            alert("Erro ao carregar clientes. Veja o console.");
        } finally {
            setLoadingList(false);
        }
    }, []);

    useEffect(() => {
        void carregar();
    }, [carregar]);

    const handleCreate = useCallback(
        async (payload: CreateClientePayload) => {
            try {
                setCreating(true);

                const created = await createCliente(payload);

                // joga o novo cliente no topo da lista
                setClientes(prev => [created, ...prev]);

                // se preferir sempre refazer o GET depois de criar:
                // await carregar();
            } catch (err: any) {
                console.error("Erro ao criar cliente", err?.response?.data ?? err);
                const msg =
                    err?.response?.data?.message ||
                    err?.response?.data?.errors ||
                    "Erro ao salvar cliente. Veja o console.";
                alert(typeof msg === "string" ? msg : "Erro ao salvar cliente.");
                throw err; // deixa o form saber que deu erro se precisar
            } finally {
                setCreating(false);
            }
        },
        [carregar]
    );

    return {
        clientes,
        loadingList,
        creating,
        reload: carregar,
        create: handleCreate,
    };
}
