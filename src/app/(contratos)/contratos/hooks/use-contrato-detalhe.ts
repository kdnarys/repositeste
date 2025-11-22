"use client";

import { contratosMock, type Contrato } from "../contratos-mock";

type UseContratoDetalheResult = {
    contrato: Contrato | null;
    isLoading: boolean;
    error: string | null;
};

export function useContratoDetalhe(id: string | number): UseContratoDetalheResult {
    const normalizedId = String(id);

    const contrato =
        contratosMock.find((c) => String(c.id) === normalizedId) ?? null;

    if (typeof window !== "undefined") {
        console.log("DEBUG useContratoDetalhe", {
            id,
            normalizedId,
            idsMock: contratosMock.map((c) => c.id),
            found: contrato,
        });
    }

    return {
        contrato,
        isLoading: false,
        error: contrato ? null : "Contrato não encontrado",
    };
}
