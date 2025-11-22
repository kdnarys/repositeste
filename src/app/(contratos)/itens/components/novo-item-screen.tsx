// src/app/(contratos)/itens/components/novo-item-screen.tsx
"use client";

import { useState } from "react";

import { createItem } from "@/services/rental-items";
import { ItemForm } from "./item-form";

export function NovoItemScreen() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState<number | "">("");
    const [icon, setIcon] = useState("");
    const [saving, setSaving] = useState(false);

    const handleClear = () => {
        setName("");
        setDescription("");
        setPrice("");
        setIcon("");
    };

    const handleCreate = () => {
        const priceNum = Number(price) || 0;

        if (!name.trim()) {
            alert("Nome é obrigatório.");
            return;
        }

        if (priceNum <= 0) {
            alert("Preço deve ser maior que zero.");
            return;
        }

        setSaving(true);

        try {
            const item = createItem({
                name: name.trim(),
                price: priceNum,
                icon: icon.trim() || undefined,
                // se depois quiser usar description no service, é só passar aqui também
            });

            alert(`Item criado: ${item.name} (id: ${item.id})`);
            handleClear();
        } catch (e) {
            console.error(e);
            alert("Erro ao criar item. Ver console.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="p-8 space-y-6">
            <div>
                <h1 className="mb-2 text-3xl font-bold">Novo Item de Locação (Mock)</h1>
                <p className="text-muted-foreground">
                    Cadastre itens que poderão ser usados na montagem dos contratos de
                    locação.
                </p>
            </div>

            <ItemForm
                name={name}
                description={description}
                price={price}
                icon={icon}
                saving={saving}
                onChangeName={setName}
                onChangeDescription={setDescription}
                onChangePrice={setPrice}
                onChangeIcon={setIcon}
                onSubmit={handleCreate}
                onClear={handleClear}
            />
        </div>
    );
}
