"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchClientes, createCliente } from "@/services/clientes";

export function useClientes() {
    const queryClient = useQueryClient();
    const QUERY_KEY = ["clientes-list"];

    // 1. GET: Listagem com Cache e Revalidação
    const {
        data: clientes = [],
        isLoading: loadingList,
        refetch
    } = useQuery({
        queryKey: QUERY_KEY,
        queryFn: fetchClientes,
        staleTime: 1000 * 60 * 5, // Dados considerados frescos por 5 minutos
        retry: false, // Não fica tentando infinitamente se falhar (401/500)
    });

    // 2. POST: Criação com Invalidação Automática
    const { mutateAsync: create, isPending: creating } = useMutation({
        mutationFn: createCliente,
        onSuccess: () => {
            // O "TanStack da vida": marca a lista como velha e busca de novo em background
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });

    // 3. Wrapper para refresh manual (usado pelo Delete na UI)
    const refresh = async () => {
        // Invalida para garantir integridade ou refetch para forçar agora
        await queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    };

    return {
        clientes,
        loadingList,
        create,    // Substitui o handleCreate manual
        creating,  // Substitui o estado 'creating' manual
        refresh,   // A função que faltava para o seu Delete funcionar
    };
}