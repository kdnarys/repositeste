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
    dailyPrice: number | "";
    weeklyPrice: number | "";
    monthlyPrice: number | "";
    saving: boolean;
    onChangeName: (value: string) => void;
    onChangeDescription: (value: string) => void;
    onChangeDailyPrice: (value: number | "") => void;
    onChangeWeeklyPrice: (value: number | "") => void;
    onChangeMonthlyPrice: (value: number | "") => void;
    onChangeIcon: (value: string) => void;
    onSubmit: () => void;
    onClear: () => void;
};

export function ItemForm({
    name,
    description,
    dailyPrice,
    weeklyPrice,
    monthlyPrice,
    saving,
    onChangeName,
    onChangeDescription,
    onChangeDailyPrice,
    onChangeWeeklyPrice,
    onChangeMonthlyPrice,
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
                            <Label htmlFor="item-name">Nome do item *</Label>
                            <Input
                                id="item-name"
                                value={name}
                                onChange={e => onChangeName(e.target.value)}
                                placeholder="Ex: Cadeira de plástico"
                                className="h-12 rounded-2xl"
                            />
                        </div>

                        <div>
                            <Label htmlFor="item-desc">Descrição</Label>
                            <Textarea
                                id="item-desc"
                                value={description}
                                onChange={e => onChangeDescription(e.target.value)}
                                placeholder="Opcional: descrição curta do item"
                                className="min-h-[80px] rounded-2xl"
                            />
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            <div>
                                <Label htmlFor="item-price-daily">Valor diária (R$)</Label>
                                <Input
                                    id="item-price-daily"
                                    type="number"
                                    value={dailyPrice === "" ? "" : String(dailyPrice)}
                                    onChange={e =>
                                        onChangeDailyPrice(
                                            e.target.value === "" ? "" : Number(e.target.value),
                                        )
                                    }
                                    placeholder="Ex: 15,00"
                                    className="h-12 rounded-2xl"
                                />
                            </div>

                            <div>
                                <Label htmlFor="item-price-weekly">Valor semanal (R$)</Label>
                                <Input
                                    id="item-price-weekly"
                                    type="number"
                                    value={weeklyPrice === "" ? "" : String(weeklyPrice)}
                                    onChange={e =>
                                        onChangeWeeklyPrice(
                                            e.target.value === "" ? "" : Number(e.target.value),
                                        )
                                    }
                                    placeholder="Ex: 70,00"
                                    className="h-12 rounded-2xl"
                                />
                            </div>

                            <div>
                                <Label htmlFor="item-price-monthly">Valor mensal (R$)</Label>
                                <Input
                                    id="item-price-monthly"
                                    type="number"
                                    value={monthlyPrice === "" ? "" : String(monthlyPrice)}
                                    onChange={e =>
                                        onChangeMonthlyPrice(
                                            e.target.value === "" ? "" : Number(e.target.value),
                                        )
                                    }
                                    placeholder="Ex: 200,00"
                                    className="h-12 rounded-2xl"
                                />
                            </div>
                        </div>



                        <div className="flex gap-3 pt-2">
                            <Button onClick={onSubmit} disabled={saving}>
                                {saving ? "Salvando..." : "Criar item"}
                            </Button>

                            <Button
                                variant="outline"
                                type="button"
                                onClick={onClear}
                                disabled={saving}
                            >
                                Limpar
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <p className="text-sm text-muted-foreground">
                Este formulário cria itens diretamente na API (<code>g_itens</code>).
                Depois vamos usar esses itens na tela de <code>novo-contrato</code> para
                montar as locações.
            </p>
        </div>
    );
}
