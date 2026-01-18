export type ProximaEntrega = {
    id: number;
    cliente: string;
    data: string;
    itens: string;
    valor: number; // numérico para facilitar cálculos
};

export type DashboardResumo = {
    totalContratosMes: number;
    pendentes: number;
    pagos: number;
    aReceber: number;
    proximasEntregas: ProximaEntrega[];
};

export const dashboardResumoMock: DashboardResumo = {
    totalContratosMes: 24,
    pendentes: 5,
    pagos: 18,
    aReceber: 8450, // 8450.00
    proximasEntregas: [
        {
            id: 1,
            cliente: "Maria Silva",
            data: "15/11/2025",
            itens: "Mesa + 8 Cadeiras",
            valor: 450,
        },
        {
            id: 2,
            cliente: "João Santos",
            data: "16/11/2025",
            itens: "Tampão + Toalhas",
            valor: 280,
        },
        {
            id: 3,
            cliente: "Ana Costa",
            data: "18/11/2025",
            itens: "Geleira + Cadeiras",
            valor: 380,
        },
    ],
};
