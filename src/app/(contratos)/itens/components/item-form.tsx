"use client";

import { Package, AlignLeft, DollarSign, Save, Eraser } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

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
    onSubmit,
    onClear,
}: ItemFormProps) {
    return (
        <div className="space-y-8">

            {/* Seção 1: Identificação */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Package className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-sm text-slate-700 uppercase tracking-wide">Identificação</h3>
                </div>

                <div className="grid gap-5">
                    <div>
                        <Label htmlFor="item-name" className="mb-1.5 block text-slate-600">Nome do item <span className="text-red-500">*</span></Label>
                        <div className="relative">
                            <Input
                                id="item-name"
                                value={name}
                                onChange={e => onChangeName(e.target.value)}
                                placeholder="Ex: Cadeira de Festa"
                                className="h-11 rounded-xl pl-4"
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="item-desc" className="mb-1.5 block text-slate-600">Descrição detalhada</Label>
                        <div className="relative">
                            <AlignLeft className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
                            <Textarea
                                id="item-desc"
                                value={description}
                                onChange={e => onChangeDescription(e.target.value)}
                                placeholder="Especificações técnicas, marca, modelo, voltagem..."
                                className="min-h-[100px] rounded-xl pl-10 py-3 resize-none"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Seção 2: Precificação */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                        <DollarSign className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-sm text-slate-700 uppercase tracking-wide">Tabela de Preços</h3>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                    <div>
                        <Label htmlFor="item-price-daily" className="mb-1.5 block text-slate-600">Diária (R$)</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">R$</span>
                            <Input
                                id="item-price-daily"
                                type="number"
                                value={dailyPrice === "" ? "" : String(dailyPrice)}
                                onChange={e => onChangeDailyPrice(e.target.value === "" ? "" : Number(e.target.value))}
                                placeholder="0,00"
                                className="h-11 rounded-xl pl-8 font-mono font-medium focus:border-emerald-500/50 focus:ring-emerald-500/20"
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="item-price-weekly" className="mb-1.5 block text-slate-600">Semanal (R$)</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">R$</span>
                            <Input
                                id="item-price-weekly"
                                type="number"
                                value={weeklyPrice === "" ? "" : String(weeklyPrice)}
                                onChange={e => onChangeWeeklyPrice(e.target.value === "" ? "" : Number(e.target.value))}
                                placeholder="0,00"
                                className="h-11 rounded-xl pl-8 font-mono font-medium"
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="item-price-monthly" className="mb-1.5 block text-slate-600">Mensal (R$)</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">R$</span>
                            <Input
                                id="item-price-monthly"
                                type="number"
                                value={monthlyPrice === "" ? "" : String(monthlyPrice)}
                                onChange={e => onChangeMonthlyPrice(e.target.value === "" ? "" : Number(e.target.value))}
                                placeholder="0,00"
                                className="h-11 rounded-xl pl-8 font-mono font-medium"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <Separator />

            {/* Ações */}
            <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                    variant="outline"
                    type="button"
                    onClick={onClear}
                    disabled={saving}
                    className="h-11 rounded-xl gap-2 px-6"
                >
                    <Eraser className="w-4 h-4" />
                    Limpar
                </Button>

                <Button
                    onClick={onSubmit}
                    disabled={saving}
                    className="h-11 rounded-xl gap-2 px-8 font-semibold shadow-sm transition-all hover:shadow-md"
                >
                    <Save className="w-4 h-4" />
                    {saving ? "Salvando..." : "Cadastrar Item"}
                </Button>
            </div>
        </div>
    );
}