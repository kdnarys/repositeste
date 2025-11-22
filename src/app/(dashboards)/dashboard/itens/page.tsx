"use client";

import { useState } from "react";
import { createItem } from "@/services/rental-items";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function NovoItemPage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState<number | "">("");
    const [icon, setIcon] = useState("");
    const [saving, setSaving] = useState(false);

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
            });

            // feedback mínimo
            alert(`Item criado: ${item.name} (id: ${item.id})`);
            // limpar formulário
            setName("");
            setDescription("");
            setPrice("");
            setIcon("");
        } catch (e) {
            console.error(e);
            alert("Erro ao criar item. Ver console.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Novo Item de Alocação (Mock)</h1>

            <div className="max-w-3xl">
                <Card className="shadow-sm mb-6">
                    <CardHeader>
                        <CardTitle>Dados do item</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4">
                            <div>
                                <Label htmlFor="item-name">Nome</Label>
                                <Input
                                    id="item-name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Ex: Mesa dobrável"
                                    className="h-12 rounded-2xl"
                                />
                            </div>

                            <div>
                                <Label htmlFor="item-desc">Descrição</Label>
                                <Textarea
                                    id="item-desc"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Opcional: descrição curta do item"
                                    className="rounded-2xl min-h-[80px]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="item-price">Preço (R$)</Label>
                                    <Input
                                        id="item-price"
                                        type="number"
                                        value={price === "" ? "" : String(price)}
                                        onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
                                        placeholder="Ex: 50"
                                        className="h-12 rounded-2xl"
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="item-icon">Ícone (opcional)</Label>
                                    <Input
                                        id="item-icon"
                                        value={icon}
                                        onChange={(e) => setIcon(e.target.value)}
                                        placeholder="Ex: 🪑"
                                        className="h-12 rounded-2xl"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <Button onClick={handleCreate} disabled={saving}>
                                    {saving ? "Salvando..." : "Criar item"}
                                </Button>
                                <Button variant="outline" onClick={() => { setName(""); setDescription(""); setPrice(""); setIcon(""); }}>
                                    Limpar
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <p className="text-sm text-muted-foreground">
                    Este formulário salva o item no <code>localStorage</code> (mock). Depois você pode consumir os itens em <code>novo-contrato</code> via leitura do mesmo storage ou usando a função <code>listItems()</code> do serviço.
                </p>
            </div>
        </div>
    );
}
