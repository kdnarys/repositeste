// src/services/pagamentos.ts
import { Api } from './api';

export type FormaPagamento = {
    id: number;
    descricao: string;
};

export type StatusPagamento = {
    id: number;
    descricao: string;
};

type ListResponse<TItem> = {
    status: string;
    message: string;
    data: {
        pagy: {
            current_page: number;
            total_pages: number;
            total_count: number;
            per_page: number;
        };
        items: TItem[];
    };
};

export async function fetchFormasPagamento(): Promise<FormaPagamento[]> {
    const { data } = await Api.get<ListResponse<FormaPagamento>>('/g_formas_pagamento');
    return data.data.items;
}

export async function fetchStatusPagamentos(): Promise<StatusPagamento[]> {
    const { data } = await Api.get<ListResponse<StatusPagamento>>('/g_status_pagamentos');
    return data.data.items;
}
