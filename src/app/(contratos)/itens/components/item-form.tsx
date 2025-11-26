// src/app/(contratos)/itens/components/item-form.tsx
'use client';

import { Package, AlignLeft, DollarSign, Save, Eraser, Trash2 } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import DeleteConfirmation from '@/components/sweetalert2/delete-confirmation';
import type { ItemFormMode, ItemFormProps } from '@/@types/TItens';

export function ItemForm({
    name,
    description,
    dailyPrice,
    weeklyPrice,
    monthlyPrice,
    saving,
    mode = 'create',
    deleting,
    onDelete,
    onChangeName,
    onChangeDescription,
    onChangeDailyPrice,
    onChangeWeeklyPrice,
    onChangeMonthlyPrice,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onChangeIcon,
    onSubmit,
    onClear,
}: ItemFormProps) {
    const isEditMode: ItemFormMode = mode === 'edit' ? 'edit' : 'create';

    return (
        <div className="space-y-8">
            {/* Seção 1: Identificação */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Package className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold text-sm text-slate-700 uppercase tracking-wide">
                        {isEditMode === 'edit' ? 'Editar item' : 'Identificação'}
                    </h3>
                </div>

                <div className="grid gap-5">
                    <div>
                        <Label htmlFor="item-name" className="mb-1.5 block text-slate-600">
                            Nome do item <span className="text-red-500">*</span>
                        </Label>
                        <div className="relative">
                            <Input
                                id="item-name"
                                value={name}
                                onChange={(e) => onChangeName(e.target.value)}
                                placeholder="Ex: Cadeira de Festa"
                                className="h-11 rounded-xl pl-4"
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="item-desc" className="mb-1.5 block text-slate-600">
                            Descrição detalhada
                        </Label>
                        <div className="relative">
                            <AlignLeft className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" />
                            <Textarea
                                id="item-desc"
                                value={description}
                                onChange={(e) => onChangeDescription(e.target.value)}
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
                    <h3 className="font-semibold text-sm text-slate-700 uppercase tracking-wide">
                        Tabela de Preços
                    </h3>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                    <div>
                        <Label htmlFor="item-price-daily" className="mb-1.5 block text-slate-600">
                            Diária (R$)
                        </Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">
                                R$
                            </span>
                            <Input
                                id="item-price-daily"
                                type="number"
                                value={dailyPrice === '' ? '' : String(dailyPrice)}
                                onChange={(e) =>
                                    onChangeDailyPrice(e.target.value === '' ? '' : Number(e.target.value))
                                }
                                placeholder="0,00"
                                className="h-11 rounded-xl pl-8 font-mono font-medium focus:border-emerald-500/50 focus:ring-emerald-500/20"
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="item-price-weekly" className="mb-1.5 block text-slate-600">
                            Semanal (R$)
                        </Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">
                                R$
                            </span>
                            <Input
                                id="item-price-weekly"
                                type="number"
                                value={weeklyPrice === '' ? '' : String(weeklyPrice)}
                                onChange={(e) =>
                                    onChangeWeeklyPrice(e.target.value === '' ? '' : Number(e.target.value))
                                }
                                placeholder="0,00"
                                className="h-11 rounded-xl pl-8 font-mono font-medium"
                            />
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="item-price-monthly" className="mb-1.5 block text-slate-600">
                            Mensal (R$)
                        </Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground">
                                R$
                            </span>
                            <Input
                                id="item-price-monthly"
                                type="number"
                                value={monthlyPrice === '' ? '' : String(monthlyPrice)}
                                onChange={(e) =>
                                    onChangeMonthlyPrice(e.target.value === '' ? '' : Number(e.target.value))
                                }
                                placeholder="0,00"
                                className="h-11 rounded-xl pl-8 font-mono font-medium"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <Separator />

            {/* Ações */}
            <div className="flex items-center justify-between gap-4 pt-2">
                {/* Botão excluir apenas no modo edição, com modal de confirmação */}
                {isEditMode === 'edit' && onDelete && (
                    <DeleteConfirmation
                        title="Excluir item"
                        text="Tem certeza que deseja excluir este item? Essa ação não poderá ser desfeita."
                        onConfirm={onDelete}
                        trigger={
                            <Button
                                type="button"
                                variant="outline"
                                className="h-11 rounded-xl gap-2 px-6 border-red-200 text-red-600 hover:bg-red-50"
                                disabled={saving || deleting}
                            >
                                <Trash2 className="w-4 h-4" />
                                {deleting ? 'Excluindo...' : 'Excluir'}
                            </Button>
                        }
                    />
                )}

                <div className="flex items-center gap-3 ml-auto">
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
                        {saving ? 'Salvando...' : isEditMode === 'edit' ? 'Salvar alterações' : 'Cadastrar Item'}
                    </Button>
                </div>
            </div>
        </div>
    );
}
