// src/app/(contratos)/itens/components/novo-item-screen.tsx
"use client";

import { useState } from "react";

import { ItemForm } from "./item-form";
import { ItensList } from "./itens-list";
import EditarItemModal from "./editar-item-modal";
import { useItens } from "../hooks/use-itens";

import { HeaderGlobal } from "@/components/header-global";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { Item, CreateItemPayload } from "@/services/itens";

export default function NovoItemScreen() {
    const {
        itens,
        loading,
        create,
        update,
        remove,
        creating,
        updating,
        deletingId,
    } = useItens();

    const { toastError } = useToast();

    // form de criação
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [dailyPrice, setDailyPrice] = useState<number | "">("");
    const [weeklyPrice, setWeeklyPrice] = useState<number | "">("");
    const [monthlyPrice, setMonthlyPrice] = useState<number | "">("");
    const [icon, setIcon] = useState("");

    // estado da modal de edição
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<Item | null>(null);

    const resetCreateForm = () => {
        setName("");
        setDescription("");
        setDailyPrice("");
        setWeeklyPrice("");
        setMonthlyPrice("");
        setIcon("");
    };

    const handleClearCreate = () => {
        resetCreateForm();
    };

    const handleCreateSubmit = async () => {
        const diariaNum = Number(dailyPrice) || 0;
        const semanalNum = weeklyPrice === "" ? null : Number(weeklyPrice);
        const mensalNum = monthlyPrice === "" ? null : Number(monthlyPrice);

        if (!name.trim()) {
            toastError({
                title: "Nome é obrigatório",
            });
            return;
        }

        if (diariaNum <= 0) {
            toastError({
                title: "Valor inválido",
            });
            return;
        }

        const payload: CreateItemPayload = {
            descricao: name.trim(),
            valorDiaria: diariaNum,
            valorSemanal: semanalNum,
            valorMensal: mensalNum,
            ativo: true,
        };

        try {
            await create(payload);
            resetCreateForm();
        } catch {
            // erros tratados no hook useItens
        }
    };

    // quando clicar no botão "Editar" na tabela
    const handleEditItem = (item: Item) => {
        setEditingItem(item);
        setEditModalOpen(true);
    };

    // submit da modal de edição
    const handleEditSubmit = async (payload: CreateItemPayload) => {
        if (!editingItem) return;

        try {
            await update(editingItem.id, payload);
            setEditModalOpen(false);
            setEditingItem(null);
        } catch {
            // tratado no hook
        }
    };

    // delete vindo da modal (após confirmar no DeleteConfirmation do próprio form)
    const handleEditDelete = async () => {
        if (!editingItem) return;

        try {
            await remove(editingItem.id);
            setEditModalOpen(false);
            setEditingItem(null);
        } catch {
            // tratado no hook
        }
    };

    // delete direto da tabela (já com DeleteConfirmation no botão)
    const handleDeleteFromList = async (item: Item) => {
        try {
            await remove(item.id);

            // se por algum motivo esse item também estiver na modal aberta
            if (editingItem && editingItem.id === item.id) {
                setEditModalOpen(false);
                setEditingItem(null);
            }
        } catch {
            // tratado no hook
        }
    };

    return (
        <div className="space-y-8 p-8">
            <HeaderGlobal title="Cadastro de Itens" />

            {/* CARD DE CRIAÇÃO */}
            <Card className="shadow-sm border-slate-200/60">
                <CardHeader>
                    <CardTitle>Novo Item de Locação</CardTitle>
                    <CardDescription>
                        Preencha os dados para adicionar um novo equipamento ou serviço ao catálogo
                        disponível para contratos.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <ItemForm
                        mode="create"
                        name={name}
                        description={description}
                        dailyPrice={dailyPrice}
                        weeklyPrice={weeklyPrice}
                        monthlyPrice={monthlyPrice}
                        saving={creating}
                        deleting={false}
                        onChangeName={setName}
                        onChangeDescription={setDescription}
                        onChangeDailyPrice={setDailyPrice}
                        onChangeWeeklyPrice={setWeeklyPrice}
                        onChangeMonthlyPrice={setMonthlyPrice}
                        onChangeIcon={setIcon}
                        onSubmit={handleCreateSubmit}
                        onClear={handleClearCreate}
                        onDelete={undefined}
                    />
                </CardContent>
            </Card>

            {/* LISTA DE ITENS COM BOTÃO EDITAR / EXCLUIR */}
            <ItensList
                itens={itens}
                loading={loading}
                deletingId={deletingId}
                onEdit={handleEditItem}
                onDelete={handleDeleteFromList}
            />

            {/* MODAL DE EDIÇÃO */}
            <EditarItemModal
                open={editModalOpen}
                item={editingItem}
                saving={updating}
                deleting={editingItem ? deletingId === editingItem.id : false}
                onClose={() => {
                    setEditModalOpen(false);
                    setEditingItem(null);
                }}
                onSubmit={handleEditSubmit}
                onDelete={handleEditDelete}
            />
        </div>
    );
}
