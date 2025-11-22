// src/services/contratos.ts
import { Api } from '@/services/api';

export type ContratoItemPayload = {
    g_item_id: number;
    quantidade: number;
};

export type CreateContratoPayload = {
    g_cliente_id: number;
    g_status_pagamento_id?: number;
    g_forma_pagamento_id?: number;
    data_entrega: string;
    data_devolucao: string;
    observacoes?: string;
    itens: ContratoItemPayload[];
};

type ApiCreateResponse = {
    status: string;
    message: string;
    data: {
        id: number;
        data_entrega: string;
        data_devolucao: string;
        observacoes?: string | null;
        g_cliente: any;
        g_status_pagamento: any;
        g_forma_pagamento: any;
        g_contrato_itens: Array<{ id: number; quantidade: number }>;
    };
};

export async function createContrato(
    payload: CreateContratoPayload,
): Promise<ApiCreateResponse['data']> {
    const body = {
        g_contrato: {
            g_cliente_id: payload.g_cliente_id,
            g_status_pagamento_id: payload.g_status_pagamento_id,
            g_forma_pagamento_id: payload.g_forma_pagamento_id,
            data_entrega: payload.data_entrega,
            data_devolucao: payload.data_devolucao,
            observacoes: payload.observacoes,
            g_contrato_itens_attributes: payload.itens.map(it => ({
                g_item_id: it.g_item_id,
                quantidade: it.quantidade,
            })),
        },
    };

    const { data } = await Api.post<ApiCreateResponse>('/g_contratos', body);
    return data.data;
}
    