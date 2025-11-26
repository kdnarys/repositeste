// src/app/(contratos)/itens/hooks/use-itens.ts
"use client";

import { useCallback, useEffect, useState } from "react";
import {
    fetchItens,
    createItem,
    updateItem,
    deleteItem,
    type Item,
    type CreateItemPayload,
} from "@/services/itens";
import { useToast } from "@/hooks/use-toast";

export function useItens() {
    const [itens, setItens] = useState<Item[]>([]);
    const [loading, setLoading] = useState(false);
    const [creating, setCreating] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    // aqui é o formato REAL do hook
    const { toastSuccess, toastError } = useToast();

    const carregar = useCallback(async () => {
        try {
            setLoading(true);
            const lista = await fetchItens();
            setItens(lista);
        } catch (err) {
            console.error("Erro ao carregar itens", err);
            toastError({
                title: "Erro ao carregar itens",
            });
        } finally {
            setLoading(false);
        }
    }, [toastError]);

    useEffect(() => {
        void carregar();
    }, [carregar]);

    const handleCreate = useCallback(
        async (payload: CreateItemPayload) => {
            try {
                setCreating(true);
                const created = await createItem(payload);
                setItens((prev) => [created, ...prev]);

                toastSuccess({
                    title: "Item criado",
                });

                return created;
            } catch (err) {
                console.error("Erro ao criar item", err);
                toastError({
                    title: "Erro ao criar item",
                });
                throw err;
            } finally {
                setCreating(false);
            }
        },
        [toastError, toastSuccess]
    );

    const handleUpdate = useCallback(
        async (id: number, payload: CreateItemPayload) => {
            try {
                setUpdating(true);
                const updated = await updateItem(id, payload);

                setItens((prev) =>
                    prev.map((item) => (item.id === updated.id ? updated : item))
                );

                toastSuccess({
                    title: "Item atualizado",
                });

                return updated;
            } catch (err) {
                console.error("Erro ao atualizar item", err);
                toastError({
                    title: "Erro ao atualizar item",
                });
                throw err;
            } finally {
                setUpdating(false);
            }
        },
        [toastError, toastSuccess]
    );

    const handleDelete = useCallback(
        async (id: number) => {
            try {
                setDeletingId(id);
                await deleteItem(id);

                setItens((prev) => prev.filter((item) => item.id !== id));

                toastSuccess({
                    title: "Item removido",
                });
            } catch (err) {
                console.error("Erro ao excluir item", err);
                toastError({
                    title: "Erro ao excluir item",
                });
                throw err;
            } finally {
                setDeletingId(null);
            }
        },
        [toastError, toastSuccess]
    );

    return {
        itens,
        loading,
        creating,
        updating,
        deletingId,
        reload: carregar,
        create: handleCreate,
        update: handleUpdate,
        remove: handleDelete,
    };
}
