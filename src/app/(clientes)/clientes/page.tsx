"use client";

import { ClienteForm } from "./components/cliente-form";
import { ClienteList } from "./components/cliente-list";
import { useClientes } from "./hooks/use-clientes";
import { HeaderGlobal } from "@/components/header-global";

export default function ClientesPage() {
    const {
        clientes,
        loadingList,
        creating,
        create,
        remove,     // <- pega do hook
        deleting,   // se quiser usar loading de delete na UI depois
    } = useClientes();

    return (
        <div className="space-y-8 p-8">
            <HeaderGlobal title="Gestão de Clientes" />

            <ClienteForm creating={creating} onCreate={create} />

            <ClienteList
                clientes={clientes}
                loading={loadingList}
                onDelete={remove}   // <- aqui que liga tudo
            />
        </div>
    );
}
