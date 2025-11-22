"use client";

import { ClienteForm } from "./components/cliente-form";
import { ClienteList } from "./components/cliente-list";
import { useClientes } from "./hooks/use-clientes";

// Novo Header Padronizado
import { HeaderGlobal } from "@/components/header-global";

export default function ClientesPage() {
    const { clientes, loadingList, creating, create } = useClientes();

    return (
        <div className="space-y-8 p-8">
            {/* Header Global Padronizado */}
            <HeaderGlobal title="Gestão de Clientes" />

            {/* Formulário de cadastro */}
            <ClienteForm creating={creating} onCreate={create} />

            {/* Lista de clientes */}
            <ClienteList clientes={clientes} loading={loadingList} />
        </div>
    );
}