// src/@types/contratos/TItens.ts
import type { Item, CreateItemPayload } from '@/services/itens';

export type ItensListProps = {
    itens: Item[];
    loading: boolean;
    deletingId: number | null;
    onEdit?: (item: Item) => void;
    onDelete: (item: Item) => void | Promise<void>;
};

export type ItemFormMode = 'create' | 'edit';

export type ItemFormProps = {
    name: string;
    description: string;
    dailyPrice: number | '';
    weeklyPrice: number | '';
    monthlyPrice: number | '';
    saving: boolean;

    mode?: ItemFormMode;
    deleting?: boolean;
    onDelete?: () => void;

    onChangeName: (value: string) => void;
    onChangeDescription: (value: string) => void;
    onChangeDailyPrice: (value: number | '') => void;
    onChangeWeeklyPrice: (value: number | '') => void;
    onChangeMonthlyPrice: (value: number | '') => void;
    onChangeIcon: (value: string) => void;

    onSubmit: () => void;
    onClear: () => void;
};

export type EditarItemModalProps = {
    open: boolean;
    item: Item | null;
    saving: boolean;
    deleting: boolean;
    onClose: () => void;
    onSubmit: (payload: CreateItemPayload) => Promise<void>;
    onDelete: () => Promise<void>;
};
