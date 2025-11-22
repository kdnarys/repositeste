// src/app/(clientes)/clientes/page.tsx
"use client";

import { ClienteForm } from "./components/cliente-form";
import { ClienteList } from "./components/cliente-list";
import { useClientes } from "./hooks/use-clientes";

export default function ClientesPage() {
    const { clientes, loadingList, creating, create } = useClientes();

    return (
        <div className="space-y-8 p-8">
            {/* Header */}
            <div>
                <h1 className="mb-2 text-4xl font-bold">Clientes</h1>
                <p className="text-muted-foreground">
                    Gerencie os dados dos clientes independentes dos contratos.
                </p>
            </div>

            {/* Formulário de cadastro */}
            <ClienteForm creating={creating} onCreate={create} />

            {/* Lista de clientes */}
            <ClienteList clientes={clientes} loading={loadingList} />
        </div>
    );
}
