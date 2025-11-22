// src/services/dashboard.ts
import { Api } from '@/services/api';

export type DashboardApiEntrega = {
    id: number;
    cliente_nome: string;
    data_entrega: string;
    data_devolucao: string;
    valor_total: string;
    itens_alugados: {
        item_descricao: string;
        quantidade: number;
        valor_unitario: string;
    }[];
};

export type DashboardApiData = {
    total_mes: number;
    pendentes: number;
    pagos: number;
    a_receber: string | number; // ← pode vir string tipo "450.0"
    proximas_entregas: DashboardApiEntrega[];
};

export type DashboardApiResponse = {
    status: string;
    message: string;
    data: DashboardApiData;
};

export async function fetchDashboardResumo(): Promise<DashboardApiData> {
    const { data } = await Api.get<DashboardApiResponse>('/dashboard');

    if (!data || !data.data) {
        throw new Error('Resposta inválida do endpoint /dashboard');
    }

    return data.data;
}
