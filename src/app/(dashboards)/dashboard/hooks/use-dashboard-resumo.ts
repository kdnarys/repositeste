'use client';

import { useEffect, useState } from 'react';
import { dashboardResumoMock, type DashboardResumo } from '../dashboard-mock';
import { fetchDashboardResumo, type DashboardApiData } from '@/services/dashboard';

type UseDashboardResumoResult = {
    resumo: DashboardResumo;
    loading: boolean;
    error: string | null;
};

function formatDateBr(iso: string): string {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('pt-BR');
}

function formatPeriodo(entrega: string, devolucao: string): string {
    if (!devolucao) return formatDateBr(entrega);
    return `${formatDateBr(entrega)} - ${formatDateBr(devolucao)}`;
}

function mapApiToResumo(api: DashboardApiData): DashboardResumo {
    return {
        // KPIs do topo
        totalContratosMes: api.total_mes,
        pendentes: api.pendentes,
        pagos: api.pagos,
        aReceber: Number(api.a_receber ?? 0), // ← garante número pra formatCurrency

        // Lista de próximas entregas
        proximasEntregas: api.proximas_entregas.map(entrega => ({
            id: entrega.id,
            cliente: entrega.cliente_nome,
            data: formatPeriodo(entrega.data_entrega, entrega.data_devolucao),
            valor: Number(entrega.valor_total ?? 0),
            itens: entrega.itens_alugados
                .map(i => `${i.quantidade}x ${i.item_descricao}`)
                .join(', '),
        })),
    };
}

export function useDashboardResumo(): UseDashboardResumoResult {
    const [resumo, setResumo] = useState<DashboardResumo>(dashboardResumoMock);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;

        const carregar = async () => {
            try {
                setLoading(true);
                setError(null);

                const apiData = await fetchDashboardResumo();
                if (ignore) return;

                setResumo(mapApiToResumo(apiData));
            } catch (err) {
                console.error('Erro ao carregar dashboard', err);
                if (!ignore) {
                    setError('Erro ao carregar dashboard');
                    // mantém mock como fallback
                    setResumo(dashboardResumoMock);
                }
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        void carregar();

        return () => {
            ignore = true;
        };
    }, []);

    return { resumo, loading, error };
}
