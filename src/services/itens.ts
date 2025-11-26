// src/services/itens.ts
import { Api } from '@/services/api';

export type ItemApi = {
    id: number;
    descricao: string;
    valor_diaria: string | null;
    valor_semanal: string | null;
    valor_mensal: string | null;
    ativo: boolean;
};

export type Item = {
    id: number;
    descricao: string;
    valorDiaria: number | null;
    valorSemanal: number | null;
    valorMensal: number | null;
    ativo: boolean;
};

function toNumberOrNull(value: string | null): number | null {
    if (value === null || value === undefined) return null;
    const n = Number(value);
    return Number.isNaN(n) ? null : n;
}

export function mapItemApiToItem(api: ItemApi): Item {
    return {
        id: api.id,
        descricao: api.descricao,
        valorDiaria: toNumberOrNull(api.valor_diaria),
        valorSemanal: toNumberOrNull(api.valor_semanal),
        valorMensal: toNumberOrNull(api.valor_mensal),
        ativo: api.ativo,
    };
}

type ListResponse = {
    status: string;
    message: string;
    data: {
        pagy: {
            current_page: number;
            total_pages: number;
            total_count: number;
            per_page: number;
        };
        items: ItemApi[];
    };
};

export async function fetchItens(): Promise<Item[]> {
    const { data } = await Api.get<ListResponse>('/g_itens');

    const itensApi: ItemApi[] = data?.data?.items ?? [];
    return itensApi.map(mapItemApiToItem);
}

export type CreateItemPayload = {
    descricao: string;
    valorDiaria: number;
    valorSemanal?: number | null;
    valorMensal?: number | null;
    ativo?: boolean;
};

export type UpdateItemPayload = CreateItemPayload;

function buildBodyFromPayload(payload: CreateItemPayload | UpdateItemPayload) {
    return {
        g_item: {
            descricao: payload.descricao,
            valor_diaria: payload.valorDiaria,
            valor_semanal: payload.valorSemanal ?? null,
            valor_mensal: payload.valorMensal ?? null,
            ativo: payload.ativo ?? true,
        },
    };
}

function extractItemFromResponse(data: unknown): Item {
    const raw =
        (data as any)?.data?.g_item ??
        (data as any)?.g_item ??
        data;

    if (!raw || typeof raw !== 'object') {
        console.error('Resposta inesperada da API de itens', data);
        throw new Error('Resposta inesperada da API de itens');
    }

    return mapItemApiToItem(raw as ItemApi);
}

export async function createItem(payload: CreateItemPayload): Promise<Item> {
    const body = buildBodyFromPayload(payload);
    const { data } = await Api.post('/g_itens', body);
    return extractItemFromResponse(data);
}

export async function updateItem(id: number, payload: UpdateItemPayload): Promise<Item> {
    const body = buildBodyFromPayload(payload);
    const { data } = await Api.put(`/g_itens/${id}`, body);
    return extractItemFromResponse(data);
}

export async function deleteItem(id: number): Promise<void> {
    await Api.delete(`/g_itens/${id}`);
}

/**
 * GET /g_itens/:id  -> busca um item específico
 */
export async function fetchItem(id: number): Promise<Item> {
    const { data } = await Api.get(`/g_itens/${id}`);

    return extractItemFromResponse(data);
}
