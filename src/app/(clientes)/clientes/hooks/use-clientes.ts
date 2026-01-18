"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchClientes, createCliente, deleteCliente } from "@/services/clientes";

export function useClientes() {
    const queryClient = useQueryClient();
    const QUERY_KEY = ["clientes-list"];

    const {
        data: clientes = [],
        isLoading: loadingList,
    } = useQuery({
        queryKey: QUERY_KEY,
        queryFn: fetchClientes,
        staleTime: 1000 * 60 * 5,
        retry: false,
    });

    const { mutateAsync: create, isPending: creating } = useMutation({
        mutationFn: createCliente,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });

    const { mutateAsync: remove, isPending: deleting } = useMutation({
        mutationFn: deleteCliente,
        onSuccess: () => {
            // aqui é o que você quer:
            // apagou no back, invalida a lista → React Query refaz o GET
            queryClient.invalidateQueries({ queryKey: QUERY_KEY });
        },
    });

    const refresh = async () => {
        await queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    };

    return {
        clientes,
        loadingList,

        create,
        creating,

        remove,   // <- usar no componente
        deleting,

        refresh,
    };
}
