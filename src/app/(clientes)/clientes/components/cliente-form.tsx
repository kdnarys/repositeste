"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, Search, User, Phone, CreditCard, MapPin, Calendar, FileText, Save, Eraser } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { cn } from "@/lib/utils";

import { type CreateClientePayload } from "@/services/clientes";
import { useBairros } from "@/app/(clientes)/clientes/hooks/use-bairros";
import { useToast } from "@/hooks/use-toast";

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
  nome: "", cpf: "", telefone: "", rg: "", dataNascimento: "",
  endereco: "", bairroId: null, bairroDescricao: "", localEntrega: "", observacoes: "",
};

type Props = {
  creating: boolean;
  onCreate: (payload: CreateClientePayload) => Promise<void>;
};

// Helpers de formatação
function formatCpf(value: string) { return value.replace(/\D/g, "").slice(0, 11).replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/, "$1.$2.$3-$4"); }
function unmaskCpf(value: string) { return value.replace(/\D/g, ""); }
function formatPhone(value: string) { return value.replace(/\D/g, "").slice(0, 11).replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3"); }
function unmaskPhone(value: string) { return value.replace(/\D/g, ""); }

export function ClienteForm({ creating, onCreate }: Props) {
  const [form, setForm] = useState<DadosClienteForm>(emptyForm);
  const [openBairro, setOpenBairro] = useState(false);
  const [bairroSearch, setBairroSearch] = useState("");
  const { bairros, loading: loadingBairros } = useBairros(bairroSearch);
  const { toastSuccess, toastError } = useToast();

  const setCampo = <K extends keyof DadosClienteForm>(k: K, v: DadosClienteForm[K]) => setForm(prev => ({ ...prev, [k]: v }));

  const handleSubmit = async () => {
    if (!form.nome.trim()) {
      return toastError({ title: "Nome obrigatório", description: "Por favor, informe o nome do cliente." });
    }

    const cpfRaw = unmaskCpf(form.cpf);
    const telRaw = unmaskPhone(form.telefone);

    if (cpfRaw && cpfRaw.length !== 11) {
      return toastError({ title: "CPF inválido", description: "O CPF deve conter 11 dígitos." });
    }

    if (!form.bairroId) {
      return toastError({ title: "Bairro obrigatório", description: "Selecione um bairro para prosseguir." });
    }

    try {
      await onCreate({
        nome: form.nome.trim(),
        telefone: telRaw || undefined,
        cpf: cpfRaw || undefined,
        rg: form.rg.trim() || undefined,
        data_nascimento: form.dataNascimento || undefined,
        endereco_residencial: form.endereco.trim() || undefined,
        local_entrega: form.localEntrega.trim() || undefined,
        g_bairro_id: form.bairroId,
      });

      toastSuccess({ title: "Sucesso!", description: "Cliente cadastrado corretamente." });
      handleLimpar();

    } catch (error: any) {
      console.error("Erro ao criar cliente:", error);

      // --- TRATAMENTO DE ERRO INTELIGENTE ---
      const apiErrors = error?.response?.data; // Pega o JSON de erro do Rails

      // Verifica duplicidade de CPF
      if (apiErrors?.cpf) {
        const msg = String(apiErrors.cpf[0]);
        // Detecta "taken" (já existe) ou o erro de tradução específico do Rails
        if (msg.includes("taken") || msg.includes("Translation missing")) {
          return toastError({
            title: "CPF Duplicado",
            description: `O CPF ${form.cpf} já está cadastrado para outro cliente.`
          });
        }
        return toastError({ title: "Erro no CPF", description: msg });
      }

      // Fallback genérico
      toastError({
        title: "Erro ao salvar",
        description: error?.message || "Ocorreu um erro inesperado."
      });
    }
  };

  const handleLimpar = () => {
    setForm(emptyForm);
    setBairroSearch("");
  };

  return (
    <Card className="shadow-sm border-slate-200/60">
      <CardHeader>
        <CardTitle className="text-lg text-slate-800">Novo Cliente</CardTitle>
        <CardDescription>Preencha os dados para cadastrar um novo cliente no sistema.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Dados Pessoais */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2 relative">
            <Label htmlFor="nome" className="mb-1.5 block text-slate-600">Nome Completo <span className="text-red-500">*</span></Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="nome"
                value={form.nome}
                onChange={e => setCampo("nome", e.target.value)}
                className="pl-10 h-11 rounded-xl focus-visible:ring-primary/20"
                placeholder="Ex: João da Silva"
              />
            </div>
          </div>

          <div className="relative">
            <Label htmlFor="cpf" className="mb-1.5 block text-slate-600">CPF</Label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="cpf"
                value={form.cpf}
                onChange={e => setCampo("cpf", formatCpf(e.target.value))}
                className="pl-10 h-11 rounded-xl"
                placeholder="000.000.000-00"
                maxLength={14}
              />
            </div>
          </div>

          <div className="relative">
            <Label htmlFor="telefone" className="mb-1.5 block text-slate-600">Telefone / Whatsapp</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="telefone"
                value={form.telefone}
                onChange={e => setCampo("telefone", formatPhone(e.target.value))}
                className="pl-10 h-11 rounded-xl"
                placeholder="(00) 00000-0000"
                maxLength={15}
              />
            </div>
          </div>

          <div className="relative">
            <Label htmlFor="rg" className="mb-1.5 block text-slate-600">RG</Label>
            <div className="relative">
              <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="rg"
                value={form.rg}
                onChange={e => setCampo("rg", e.target.value)}
                className="pl-10 h-11 rounded-xl"
              />
            </div>
          </div>

          <div className="relative">
            <Label htmlFor="dataNascimento" className="mb-1.5 block text-slate-600">Data de Nascimento</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="dataNascimento"
                type="date"
                value={form.dataNascimento}
                onChange={e => setCampo("dataNascimento", e.target.value)}
                className="pl-10 h-11 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Endereço */}
        <div className="grid gap-5 md:grid-cols-2 pt-4 border-t border-slate-100">
          <div className="space-y-1.5">
            <Label className="text-slate-600">Bairro <span className="text-red-500">*</span></Label>
            <Popover open={openBairro} onOpenChange={setOpenBairro}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn("h-11 w-full justify-between rounded-xl pl-3 text-left font-normal hover:bg-slate-50", !form.bairroId && "text-muted-foreground")}
                >
                  {form.bairroDescricao || "Selecione um bairro"}
                  <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[300px] p-0" align="start">
                <Command shouldFilter={false}>
                  <div className="flex items-center border-b px-2">
                    <Search className="mr-2 h-4 w-4 text-muted-foreground" />
                    <CommandInput placeholder="Buscar bairro..." value={bairroSearch} onValueChange={setBairroSearch} />
                  </div>
                  <CommandList>
                    <CommandEmpty>{loadingBairros ? "Carregando..." : "Nenhum bairro encontrado."}</CommandEmpty>
                    <CommandGroup>
                      {bairros.map(b => (
                        <CommandItem
                          key={b.id}
                          value={b.descricao}
                          onSelect={() => {
                            setForm(prev => ({ ...prev, bairroId: b.id, bairroDescricao: b.descricao }));
                            setOpenBairro(false);
                          }}
                        >
                          <Check className={cn("mr-2 h-4 w-4", form.bairroId === b.id ? "opacity-100" : "opacity-0")} />
                          {b.descricao}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          <div className="relative">
            <Label htmlFor="endereco" className="mb-1.5 block text-slate-600">Endereço Residencial</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                id="endereco"
                value={form.endereco}
                onChange={e => setCampo("endereco", e.target.value)}
                className="pl-10 h-11 rounded-xl"
              />
            </div>
          </div>

          <div className="md:col-span-2 relative">
            <Label htmlFor="localEntrega" className="mb-1.5 block text-slate-600">Local de Entrega (Opcional)</Label>
            <Input
              id="localEntrega"
              value={form.localEntrega}
              onChange={e => setCampo("localEntrega", e.target.value)}
              className="h-11 rounded-xl"
              placeholder="Ponto de referência ou instruções"
            />
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="observacoes" className="mb-1.5 block text-slate-600">Observações</Label>
            <Textarea
              id="observacoes"
              value={form.observacoes}
              onChange={e => setCampo("observacoes", e.target.value)}
              rows={3}
              className="rounded-xl resize-none"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={handleLimpar} disabled={creating} className="h-10 rounded-lg gap-2">
            <Eraser className="h-4 w-4" /> Limpar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={creating} className="h-10 rounded-lg gap-2 font-semibold shadow-sm">
            <Save className="h-4 w-4" /> {creating ? "Salvando..." : "Salvar Cliente"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}