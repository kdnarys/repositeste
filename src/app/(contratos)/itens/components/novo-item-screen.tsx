// src/app/(contratos)/itens/components/novo-item-screen.tsx
"use client";

import { useState } from "react";
import { ItemForm } from "./item-form";
import { useItens } from "../hooks/use-itens";

export function NovoItemScreen() {
    const { create, creating } = useItens();
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [dailyPrice, setDailyPrice] = useState<number | "">("");
    const [weeklyPrice, setWeeklyPrice] = useState<number | "">("");
    const [monthlyPrice, setMonthlyPrice] = useState<number | "">("");
    const [icon, setIcon] = useState("");

    const handleClear = () => {
        setName("");
        setDescription("");
        setDailyPrice("");
        setWeeklyPrice("");
        setMonthlyPrice("");
        setIcon("");
    };

    const handleCreate = async () => {
        const diariaNum = Number(dailyPrice) || 0;
        const semanalNum = weeklyPrice === "" ? undefined : Number(weeklyPrice);
        const mensalNum = monthlyPrice === "" ? undefined : Number(monthlyPrice);

        if (!name.trim()) {
            alert("Nome é obrigatório.");
            return;
        }

        if (diariaNum <= 0) {
            alert("Valor da diária deve ser maior que zero.");
            return;
        }

        try {
            const payload = {
                descricao: name.trim(),
                valorDiaria: diariaNum,
                valorSemanal: semanalNum,
                valorMensal: mensalNum,
                ativo: true,
            };

            const created = await create(payload);

            alert(`Item criado: ${created.descricao} (id: ${created.id})`);
            handleClear();
        } catch (e) {
            console.error("Erro ao salvar item", e);
            alert("Erro ao salvar item. Veja o console.");
        }
    };

    return (
        <div className="p-8 space-y-6">
            <div>
                <h1 className="mb-2 text-3xl font-bold">Novo Item de Locação</h1>
                <p className="text-muted-foreground">
                    Cadastre itens que poderão ser usados na montagem dos contratos de
                    locação.
                </p>
            </div>

            <ItemForm
                name={name}
                description={description}
                dailyPrice={dailyPrice}
                weeklyPrice={weeklyPrice}
                monthlyPrice={monthlyPrice}
                saving={creating}
                onChangeName={setName}
                onChangeDescription={setDescription}
                onChangeDailyPrice={setDailyPrice}
                onChangeWeeklyPrice={setWeeklyPrice}
                onChangeMonthlyPrice={setMonthlyPrice}
                onChangeIcon={setIcon}
                onSubmit={handleCreate}
                onClear={handleClear}
            />
        </div>
    );
}
