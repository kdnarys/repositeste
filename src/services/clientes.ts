// src/services/clientes.ts
import { Api } from "@/services/api";

// Estrutura vinda do backend
type ClienteApi = {
    id: number;
    nome: string;
    telefone: string | null;
    cpf: string | null;
    rg: string | null;
    data_nascimento: string | null;
    endereco_residencial: string | null;
    local_entrega: string | null;
    g_bairro: {
        id: number;
        descricao: string;
    } | null;
};

// Modelo que o front vai usar
export type Cliente = {
    id: number;
    nome: string;
    telefone?: string;
    telefoneFormatado?: string;
    cpf?: string;
    cpfFormatado?: string;
    rg?: string;
    dataNascimento?: string;
    enderecoResidencial?: string;
    localEntrega?: string;
    bairroId?: number;
    bairroDescricao?: string;
};

// Payload de criação vindo do form
export type CreateClientePayload = {
    nome: string;
    telefone?: string;
    cpf?: string;
    rg?: string;
    data_nascimento?: string;
    endereco_residencial?: string;
    local_entrega?: string;
    g_bairro_id?: number;
};

function formatCpf(cpf?: string | null): string | undefined {
    if (!cpf) return undefined;
    const numbers = cpf.replace(/\D/g, "").padStart(11, "0").slice(0, 11);
    if (numbers.length !== 11) return cpf;
    return numbers.replace(
        /(\d{3})(\d{3})(\d{3})(\d{2})/,
        "$1.$2.$3-$4"
    );
}

function formatPhone(phone?: string | null): string | undefined {
    if (!phone) return undefined;
    const numbers = phone.replace(/\D/g, "").slice(0, 11);
    if (numbers.length < 10) return phone;

    if (numbers.length === 10) {
        return numbers.replace(
            /(\d{2})(\d{4})(\d{4})/,
            "($1) $2-$3"
        );
    }

    return numbers.replace(
        /(\d{2})(\d{5})(\d{4})/,
        "($1) $2-$3"
    );
}

function mapApiToCliente(api: ClienteApi): Cliente {
    return {
        id: api.id,
        nome: api.nome,
        telefone: api.telefone ?? undefined,
        telefoneFormatado: formatPhone(api.telefone),
        cpf: api.cpf ?? undefined,
        cpfFormatado: formatCpf(api.cpf),
        rg: api.rg ?? undefined,
        dataNascimento: api.data_nascimento ?? undefined,
        enderecoResidencial: api.endereco_residencial ?? undefined,
        localEntrega: api.local_entrega ?? undefined,
        bairroId: api.g_bairro?.id,
        bairroDescricao: api.g_bairro?.descricao,
    };
}

// GET /g_clientes
export async function fetchClientes(): Promise<Cliente[]> {
    const { data } = await Api.get("/g_clientes");

    // estrutura: { status, message, data: { pagy, items: [...] } }
    const items: ClienteApi[] = data?.data?.items ?? data?.items ?? [];

    return items.map(mapApiToCliente);
}

// POST /g_clientes
export async function createCliente(
    payload: CreateClientePayload
): Promise<Cliente> {
    // Por enquanto, se não tiver bairro selecionado,
    // vamos mandar 1 só pra API aceitar.
    const bairroId = payload.g_bairro_id ?? 1;

    try {
        const { data } = await Api.post("/g_clientes", {
            g_cliente: {
                nome: payload.nome,
                telefone: payload.telefone,
                cpf: payload.cpf,
                rg: payload.rg,
                data_nascimento: payload.data_nascimento,
                endereco_residencial: payload.endereco_residencial,
                local_entrega: payload.local_entrega,
                g_bairro_id: bairroId,
            },
        });

        const created: ClienteApi =
            data?.data ?? data?.g_cliente ?? data;

        return mapApiToCliente(created);
    } catch (err: any) {
        // LOGA PRA VER O MOTIVO DO 422
        console.error("Erro ao criar cliente", err?.response?.data ?? err);
        throw err;
    }
}
