import {
    contratosMock,
} from "@/app/(contratos)/contratos/contratos-mock";
import { ContratoDetalheScreen } from "../components/contrato-detalhe-screen";

type RouteParams = {
    id: string;
};

type PageProps = {
    params: Promise<RouteParams>;
};

export default async function Page({ params }: PageProps) {
    const { id } = await params; // <-- aqui é o pulo do gato

    const contrato =
        contratosMock.find((c) => String(c.id) === String(id)) ?? null;

    return <ContratoDetalheScreen contrato={contrato} />;
}
