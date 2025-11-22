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

/* ------------------------------------------------------------------
 *  NOVO: tipos e função para LISTAR contratos (GET /g_contratos)
 *  Nada acima foi alterado; apenas adicionando exports novos.
 * -----------------------------------------------------------------*/

export type GContratoApi = {
    id: number;
    data_entrega: string;
    data_devolucao: string;
    observacoes: string | null;

    g_cliente: {
        id: number;
        nome: string;
        telefone: string | null;
        cpf: string | null;
        rg: string | null;
        data_nascimento: string | null;
        endereco_residencial: string | null;
        local_entrega: string | null;
    };

    g_status_pagamento: {
        id: number;
        descricao: string;
    };

    g_forma_pagamento: {
        id: number;
        descricao: string;
    };

    g_contrato_itens: {
        id: number;
        quantidade: number;
    }[];

    // se você decidir retornar valor_total na API, já está preparado
    valor_total?: string | null;
};

export type ContratoListItem = {
    id: number;
    cliente: string;
    entrega: string;   // dd/MM/yyyy
    pagamento: string; // ex: 'PIX', 'Dinheiro'
    total: number;
    status: 'pago' | 'pendente' | 'outro';
};

type ApiListResponse = {
    status: string;
    message: string;
    data: GContratoApi[];
};

function mapContratoApiToListItem(api: GContratoApi): ContratoListItem {
    const statusDesc = api.g_status_pagamento?.descricao?.toLowerCase() ?? '';

    let status: ContratoListItem['status'] = 'outro';
    if (statusDesc.includes('pago')) status = 'pago';
    else if (statusDesc.includes('pendente')) status = 'pendente';

    const totalNumber = api.valor_total ? Number(api.valor_total) : 0;

    const entrega = api.data_entrega
        ? new Date(api.data_entrega).toLocaleDateString('pt-BR')
        : '';

    return {
        id: api.id,
        cliente: api.g_cliente?.nome ?? '—',
        entrega,
        pagamento: api.g_forma_pagamento?.descricao ?? '',
        total: Number.isFinite(totalNumber) ? totalNumber : 0,
        status,
    };
}

export async function fetchContratosLista(): Promise<ContratoListItem[]> {
    const { data } = await Api.get<ApiListResponse>('/g_contratos');

    if (!Array.isArray(data.data)) return [];

    return data.data.map(mapContratoApiToListItem);
}
