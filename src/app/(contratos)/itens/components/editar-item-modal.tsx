"use client";

import { useEffect, useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";

import { ItemForm } from "./item-form";
import type { Item, CreateItemPayload } from "@/services/itens";
import { useToast } from "@/hooks/use-toast";

type EditarItemModalProps = {
    open: boolean;
    item: Item | null;
    saving: boolean;
    deleting: boolean;
    onClose: () => void;
    onSubmit: (payload: CreateItemPayload) => Promise<void>;
    onDelete: () => Promise<void>;
};

export default function EditarItemModal({
    open,
    item,
    saving,
    deleting,
    onClose,
    onSubmit,
    onDelete,
}: EditarItemModalProps) {
    const { toastError } = useToast();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [dailyPrice, setDailyPrice] = useState<number | "">("");
    const [weeklyPrice, setWeeklyPrice] = useState<number | "">("");
    const [monthlyPrice, setMonthlyPrice] = useState<number | "">("");

    // sempre que abrir a modal com um item, sincroniza os campos
    useEffect(() => {
        if (!open || !item) return;

        setName(item.descricao);
        setDescription("");
        setDailyPrice(item.valorDiaria ?? "");
        setWeeklyPrice(item.valorSemanal ?? "");
        setMonthlyPrice(item.valorMensal ?? "");
    }, [open, item]);

    const handleClear = () => {
        if (!item) return;
        setName(item.descricao);
        setDescription("");
        setDailyPrice(item.valorDiaria ?? "");
        setWeeklyPrice(item.valorSemanal ?? "");
        setMonthlyPrice(item.valorMensal ?? "");
    };

    const handleSubmit = async () => {
        if (!item) return;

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
            ativo: item.ativo,
        };

        await onSubmit(payload);
    };

    const handleDelete = async () => {
        if (!item) return;
        await onDelete();
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
        >
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Editar Item de Locação</DialogTitle>
                    <DialogDescription>
                        Atualize as informações do item cadastrado.
                    </DialogDescription>
                </DialogHeader>

                {!item ? (
                    <p className="text-sm text-muted-foreground mt-4">
                        Nenhum item selecionado.
                    </p>
                ) : (
                    <ItemForm
                        mode="edit"
                        name={name}
                        description={description}
                        dailyPrice={dailyPrice}
                        weeklyPrice={weeklyPrice}
                        monthlyPrice={monthlyPrice}
                        saving={saving}
                        deleting={deleting}
                        onChangeName={setName}
                        onChangeDescription={setDescription}
                        onChangeDailyPrice={setDailyPrice}
                        onChangeWeeklyPrice={setWeeklyPrice}
                        onChangeMonthlyPrice={setMonthlyPrice}
                        onChangeIcon={() => { }}
                        onSubmit={handleSubmit}
                        onClear={handleClear}
                        onDelete={handleDelete}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}
