export type StatusPagamento = "pago" | "pendente" | "atrasado";

export type ContratoItem = {
    descricao: string;
    quantidade: number;
    precoUnitario: number;
    total: number;
};

export type Contrato = {
    id: number;
    numero: string;

    cliente: {
        nomeCompleto: string;
        cpf: string;
        telefone: string;
        dataNascimento: string;
        endereco: string;
    };

    itens: ContratoItem[];

    observacoes: string;

    pagamento: {
        status: StatusPagamento;
        forma: string;
    };

    datas: {
        entrega: string;
        devolucao: string;
        criadoEm: string;
    };

    total: number;
};

export const contratosMock: Contrato[] = [
    {
        id: 1,
        numero: "001",
        cliente: {
            nomeCompleto: "Maria Silva Santos",
            cpf: "123.456.789-00",
            telefone: "(11) 98765-4321",
            dataNascimento: "15/03/1990",
            endereco: "Rua das Flores, 123 - Jardim Primavera",
        },
        itens: [
            { descricao: "Mesa", quantidade: 2, precoUnitario: 50, total: 100 },
            { descricao: "Cadeira com apoio", quantidade: 8, precoUnitario: 20, total: 160 },
            { descricao: "Toalha Oxford", quantidade: 2, precoUnitario: 25, total: 50 },
            { descricao: "Geleira 360L", quantidade: 1, precoUnitario: 80, total: 80 },
        ],
        observacoes:
            "Entregar às 14h. Cliente solicitou toalhas na cor branca. Endereço de entrega confirmado por WhatsApp.",
        pagamento: {
            status: "pago",
            forma: "PIX",
        },
        datas: {
            entrega: "15/11/2025",
            devolucao: "16/11/2025 às 10:00",
            criadoEm: "10/11/2025 às 16:30",
        },
        total: 450,
    },
    {
        id: 2,
        numero: "002",
        cliente: {
            nomeCompleto: "João Santos",
            cpf: "987.654.321-00",
            telefone: "(11) 99999-0000",
            dataNascimento: "20/08/1985",
            endereco: "Av. Central, 500 - Centro",
        },
        itens: [
            { descricao: "Cadeiras simples", quantidade: 10, precoUnitario: 15, total: 150 },
            { descricao: "Mesa retangular", quantidade: 1, precoUnitario: 130, total: 130 },
        ],
        observacoes: "Pagamento na entrega.",
        pagamento: {
            status: "pendente",
            forma: "Dinheiro",
        },
        datas: {
            entrega: "16/11/2025",
            devolucao: "17/11/2025 às 11:00",
            criadoEm: "11/11/2025 às 10:00",
        },
        total: 280,
    },
];
