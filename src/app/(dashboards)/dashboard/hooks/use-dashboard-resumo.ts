"use client";

import { useMemo } from "react";
import { dashboardResumoMock, type DashboardResumo } from "../dashboard-mock";

type UseDashboardResumoResult = {
    resumo: DashboardResumo;
};

export function useDashboardResumo(): UseDashboardResumoResult {
    // Se amanhã vier de API, é só trocar aqui
    const resumo = useMemo(() => dashboardResumoMock, []);

    return { resumo };
}
