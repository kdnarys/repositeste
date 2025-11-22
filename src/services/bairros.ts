import { Api } from "./api";

export type Bairro = {
    id: number;
    descricao: string;
};

export async function fetchBairros(search?: string): Promise<Bairro[]> {
    const { data } = await Api.get("/g_bairros", {
        params: {
            q: search && search.trim().length > 0 ? search.trim() : undefined,
            per_page: 300,
        },
    });

    // DEBUG pra ver se está vindo mesmo
    console.log("g_bairros raw response", data);

    const items = data?.data?.items ?? data?.items ?? [];

    return (items as any[]).map((b) => ({
        id: b.id,
        descricao: b.descricao,
    }));
}
