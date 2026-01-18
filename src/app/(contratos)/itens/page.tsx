// src/app/(contratos)/itens/page.tsx
import type { Metadata } from "next";
import NovoItemScreen from "./components/novo-item-screen";

export const metadata: Metadata = {
    title: "Cadastro de Itens",
};

export default function ItensPage() {
    return <NovoItemScreen />;
}
