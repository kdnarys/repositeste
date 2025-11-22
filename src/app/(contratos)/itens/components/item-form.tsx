// src/app/(contratos)/itens/components/item-form.tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type ItemFormProps = {
    name: string;
    description: string;
    price: number | "";
    icon: string;
    saving: boolean;
    onChangeName: (value: string) => void;
    onChangeDescription: (value: string) => void;
    onChangePrice: (value: number | "") => void;
    onChangeIcon: (value: string) => void;
    onSubmit: () => void;
    onClear: () => void;
};

export function ItemForm({
    name,
    description,
    price,
    icon,
    saving,
    onChangeName,
    onChangeDescription,
    onChangePrice,
    onChangeIcon,
    onSubmit,
    onClear,
}: ItemFormProps) {
    return (
        <div className="max-w-3xl">
            <Card className="mb-6 shadow-sm">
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
                                onChange={(e) => onChangeName(e.target.value)}
                                placeholder="Ex: Mesa dobrável"
                                className="h-12 rounded-2xl"
                            />
                        </div>

                        <div>
                            <Label htmlFor="item-desc">Descrição</Label>
                            <Textarea
                                id="item-desc"
                                value={description}
                                onChange={(e) => onChangeDescription(e.target.value)}
                                placeholder="Opcional: descrição curta do item"
                                className="min-h-[80px] rounded-2xl"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="item-price">Preço (R$)</Label>
                                <Input
                                    id="item-price"
                                    type="number"
                                    value={price === "" ? "" : String(price)}
                                    onChange={(e) =>
                                        onChangePrice(
                                            e.target.value === "" ? "" : Number(e.target.value)
                                        )
                                    }
                                    placeholder="Ex: 50"
                                    className="h-12 rounded-2xl"
                                />
                            </div>


                        </div>

                        <div className="flex gap-3 pt-2">
                            <Button onClick={onSubmit} disabled={saving}>
                                {saving ? "Salvando..." : "Criar item"}
                            </Button>

                            <Button variant="outline" type="button" onClick={onClear}>
                                Limpar
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <p className="text-sm text-muted-foreground">
                Este formulário salva o item no <code>localStorage</code> (mock). Depois
                você pode consumir os itens em <code>novo-contrato</code> lendo o mesmo
                storage ou usando a função <code>listItems()</code> do serviço.
            </p>
        </div>
    );
}
