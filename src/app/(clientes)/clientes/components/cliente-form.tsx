// src/app/(clientes)/clientes/components/cliente-form.tsx
"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";

import { type CreateClientePayload } from "@/services/clientes";
import { useBairros } from "@/app/(clientes)/clientes/hooks/use-bairros";

type DadosClienteForm = {
    nome: string;
    cpf: string;
    telefone: string;
    rg: string;
    dataNascimento: string;
    endereco: string;
    bairroId: number | null;
    bairroDescricao: string;
    localEntrega: string;
    observacoes: string;
};

const emptyForm: DadosClienteForm = {
    nome: "",
    cpf: "",
    telefone: "",
    rg: "",
    dataNascimento: "",
    endereco: "",
    bairroId: null,
    bairroDescricao: "",
    localEntrega: "",
    observacoes: "",
};

type Props = {
    creating: boolean;
    onCreate: (payload: CreateClientePayload) => Promise<void>;
};

function formatCpf(value: string): string {
    const numbers = value.replace(/\D/g, "").slice(0, 11);

    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 6) return numbers.replace(/(\d{3})(\d+)/, "$1.$2");
    if (numbers.length <= 9)
        return numbers.replace(/(\d{3})(\d{3})(\d+)/, "$1.$2.$3");

    return numbers.replace(
        /(\d{3})(\d{3})(\d{3})(\d{1,2})/,
        "$1.$2.$3-$4",
    );
}

function unmaskCpf(value: string): string {
    return value.replace(/\D/g, "");
}

function formatPhone(value: string): string {
    const numbers = value.replace(/\D/g, "").slice(0, 11);

    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 6) return numbers.replace(/(\d{2})(\d+)/, "($1) $2");
    if (numbers.length <= 10)
        return numbers.replace(/(\d{2})(\d{4})(\d+)/, "($1) $2-$3");

    return numbers.replace(/(\d{2})(\d{5})(\d+)/, "($1) $2-$3");
}

function unmaskPhone(value: string): string {
    return value.replace(/\D/g, "");
}

export function ClienteForm({ creating, onCreate }: Props) {
    const [form, setForm] = useState<DadosClienteForm>(emptyForm);

    // controle do combobox de bairros
    const [openBairro, setOpenBairro] = useState(false);
    const [bairroSearch, setBairroSearch] = useState("");
    const { bairros, loading: loadingBairros } = useBairros(bairroSearch);

    const setCampo = <K extends keyof DadosClienteForm>(
        k: K,
        v: DadosClienteForm[K],
    ) => {
        setForm(prev => ({ ...prev, [k]: v }));
    };

    const handleCpfChange = (value: string) => {
        setCampo("cpf", formatCpf(value));
    };

    const handleTelefoneChange = (value: string) => {
        setCampo("telefone", formatPhone(value));
    };

    const handleSubmit = async () => {
        if (!form.nome.trim()) {
            alert("Nome é obrigatório.");
            return;
        }

        const cpfRaw = unmaskCpf(form.cpf);
        if (cpfRaw && cpfRaw.length !== 11) {
            alert("CPF deve ter 11 dígitos.");
            return;
        }

        const telRaw = unmaskPhone(form.telefone);
        if (telRaw && telRaw.length < 10) {
            alert("Telefone parece inválido.");
            return;
        }

        if (!form.bairroId) {
            alert("Selecione um bairro.");
            return;
        }

        const payload: CreateClientePayload = {
            nome: form.nome.trim(),
            telefone: telRaw || undefined,
            cpf: cpfRaw || undefined,
            rg: form.rg.trim() || undefined,
            data_nascimento: form.dataNascimento || undefined,
            endereco_residencial: form.endereco.trim() || undefined,
            local_entrega: form.localEntrega.trim() || undefined,
            g_bairro_id: form.bairroId,
        };

        await onCreate(payload);

        // se chegou aqui sem exception, limpa pra cadastrar outro
        setForm(emptyForm);
        setBairroSearch("");
        setOpenBairro(false);
    };

    const handleLimpar = () => {
        setForm(emptyForm);
        setBairroSearch("");
        setOpenBairro(false);
    };

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Cadastro de Cliente</CardTitle>
                <CardDescription>
                    Use este formulário para criar ou atualizar um cliente.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="nome">Nome Completo *</Label>
                        <Input
                            id="nome"
                            value={form.nome}
                            onChange={e => setCampo("nome", e.target.value)}
                            className="h-12 rounded-2xl"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="cpf">CPF</Label>
                        <Input
                            id="cpf"
                            value={form.cpf}
                            onChange={e => handleCpfChange(e.target.value)}
                            placeholder="000.000.000-00"
                            maxLength={14}
                            className="h-12 rounded-2xl"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="telefone">Telefone</Label>
                        <Input
                            id="telefone"
                            value={form.telefone}
                            onChange={e => handleTelefoneChange(e.target.value)}
                            placeholder="(00) 00000-0000"
                            maxLength={15}
                            className="h-12 rounded-2xl"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="rg">RG</Label>
                        <Input
                            id="rg"
                            value={form.rg}
                            onChange={e => setCampo("rg", e.target.value)}
                            className="h-12 rounded-2xl"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="dataNascimento">Data de Nascimento</Label>
                        <Input
                            id="dataNascimento"
                            type="date"
                            value={form.dataNascimento}
                            onChange={e => setCampo("dataNascimento", e.target.value)}
                            className="h-12 rounded-2xl"
                        />
                    </div>

                    {/* Combobox de Bairro */}
                    <div className="space-y-2">
                        <Label>Bairro</Label>
                        <Popover open={openBairro} onOpenChange={setOpenBairro}>
                            <PopoverTrigger asChild>
                                <Button
                                    type="button"
                                    variant="outline"
                                    role="combobox"
                                    className={cn(
                                        "h-12 w-full justify-between rounded-2xl",
                                        !form.bairroId && "text-muted-foreground",
                                    )}
                                >
                                    {form.bairroDescricao || "Selecione um bairro"}
                                    <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[280px] p-0">
                                <Command shouldFilter={false}>
                                    <div className="flex items-center border-b px-2">
                                        <Search className="mr-2 h-4 w-4 text-muted-foreground" />
                                        <CommandInput
                                            placeholder="Buscar bairro..."
                                            value={bairroSearch}
                                            onValueChange={setBairroSearch}
                                        />
                                    </div>

                                    <CommandEmpty>
                                        {loadingBairros
                                            ? "Carregando bairros..."
                                            : "Nenhum bairro encontrado."}
                                    </CommandEmpty>

                                    <CommandList>
                                        <CommandGroup>
                                            {bairros.map(b => (
                                                <CommandItem
                                                    key={b.id}
                                                    value={b.descricao}
                                                    onSelect={() => {
                                                        setForm(prev => ({
                                                            ...prev,
                                                            bairroId: b.id,
                                                            bairroDescricao: b.descricao,
                                                        }));
                                                        setOpenBairro(false);
                                                    }}
                                                >
                                                    <Check
                                                        className={cn(
                                                            "mr-2 h-4 w-4",
                                                            form.bairroId === b.id
                                                                ? "opacity-100"
                                                                : "opacity-0",
                                                        )}
                                                    />
                                                    {b.descricao}
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="endereco">Endereço Residencial</Label>
                        <Input
                            id="endereco"
                            value={form.endereco}
                            onChange={e => setCampo("endereco", e.target.value)}
                            className="h-12 rounded-2xl"
                        />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="localEntrega">Local de Entrega</Label>
                        <Input
                            id="localEntrega"
                            value={form.localEntrega}
                            onChange={e => setCampo("localEntrega", e.target.value)}
                            className="h-12 rounded-2xl"
                        />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="observacoes">Observações</Label>
                        <Textarea
                            id="observacoes"
                            value={form.observacoes}
                            onChange={e => setCampo("observacoes", e.target.value)}
                            rows={3}
                            className="rounded-2xl"
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleLimpar}
                        disabled={creating}
                    >
                        Limpar
                    </Button>

                    <Button
                        type="button"
                        onClick={handleSubmit}
                        disabled={creating}
                    >
                        {creating ? "Salvando..." : "Salvar Cliente"}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
