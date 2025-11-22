// src/app/(clientes)/clientes/hooks/use-bairros.ts
"use client";

import { useEffect, useState } from "react";
import { fetchBairros, type Bairro } from "@/services/bairros";

export function useBairros(search: string) {
    const [bairros, setBairros] = useState<Bairro[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let cancelado = false;

        async function run() {
            setLoading(true);
            try {
                const lista = await fetchBairros(search);
                if (!cancelado) setBairros(lista);
            } catch (err) {
                console.error("Erro ao buscar bairros", err);
                if (!cancelado) setBairros([]);
            } finally {
                if (!cancelado) setLoading(false);
            }
        }

        void run();
        return () => {
            cancelado = true;
        };
    }, [search]);

    return { bairros, loading };
}
