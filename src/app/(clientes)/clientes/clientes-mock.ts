export type Cliente = {
    id: string;
    nome: string;
    cpf?: string;
    telefone?: string;
    nascimento?: string;
    endereco?: string;
    bairro?: string;
    localEntrega?: string;
    observacoes?: string;
};

export const clientesMock: Cliente[] = [
    {
        id: "1",
        nome: "Maria Silva Santos",
        cpf: "123.456.789-00",
        telefone: "(11) 98765-4321",
        nascimento: "1990-03-15",
        endereco: "Rua das Flores, 123",
        bairro: "Jardim Primavera",
        localEntrega: "Mesmo endereço",
        observacoes: "Cliente prefere contato por WhatsApp",
    },
    {
        id: "2",
        nome: "João Santos",
        cpf: "987.654.321-00",
        telefone: "(11) 99999-0000",
        nascimento: "1985-08-20",
        endereco: "Av. Central, 500",
        bairro: "Centro",
        localEntrega: "Salão de festas do condomínio",
        observacoes: "",
    },
];
