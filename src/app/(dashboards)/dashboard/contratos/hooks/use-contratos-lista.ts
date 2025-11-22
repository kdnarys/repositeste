"use client";

import { useMemo } from "react";
import {
    contratosMock,
    type StatusPagamento,
} from "@/app/(dashboards)/dashboard/contratos/contratos-mock";

export type ContratoResumo = {
    id: number;
    cliente: string;
    entrega: string;
    total: number;
    pagamento: string;
    status: StatusPagamento;
};

type UseContratosListaResult = {
    contratos: ContratoResumo[];
};

export function useContratosLista(): UseContratosListaResult {
    const contratos = useMemo<ContratoResumo[]>(
        () =>
            contratosMock.map((c) => ({
                id: c.id,
                cliente: c.cliente.nomeCompleto,
                entrega: c.datas.entrega,
                total: c.total,
                pagamento: c.pagamento.forma,
                status: c.pagamento.status,
            })),
        []
    );

    return { contratos };
}
