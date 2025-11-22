"use client";

import { useState } from "react";
import { Copy, Phone, MapPin, User, CreditCard, Check } from "lucide-react"; // Ícones padrão shadcn
import { HugeiconsIcon } from "@hugeicons/react";
import { EyeIcon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
// Opcional: para feedback de cópia
// Substitui a dependência 'sonner' por um fallback simples para evitar erro quando a lib não está instalada.
const toast: { success: (msg: string) => void } = {
    success: (msg: string) => {
        // Tenta usar a Notification API se permissão já tiver sido concedida,
        // caso contrário faz log no console como fallback.
        if (typeof window !== "undefined" && "Notification" in window) {
            try {
                if (Notification.permission === "granted") {
                    // eslint-disable-next-line no-new
                    new Notification(String(msg));
                    return;
                }
            } catch {
                // ignore
            }
        }
        console.info(msg);
    },
};

import type { Cliente } from "@/services/clientes";

type ClienteResumoModalProps = {
    cliente: Cliente | null;
};

export function ClienteResumoModal({ cliente }: ClienteResumoModalProps) {
    const [aberto, setAberto] = useState(false);

    if (!cliente) return null;

    // Helper para gerar iniciais
    const iniciais = cliente.nome
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase();

    const handleCopy = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        toast.success(`${label} copiado!`);
    };

    return (
        <>
            {/* TRIGGER: Card Lateral Compacto e Elegante */}
            <div className="group relative flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-background/50 p-3 transition-all hover:border-primary/20 hover:bg-accent/50 hover:shadow-sm">
                <div className="flex items-center gap-3 overflow-hidden">
                    <Avatar className="h-9 w-9 border border-border/50">
                        <AvatarImage src={""} alt={cliente.nome} /> {/* Adicione URL da foto se tiver */}
                        <AvatarFallback className="bg-primary/10 text-xs font-bold text-primary">
                            {iniciais}
                        </AvatarFallback>
                    </Avatar>

                    <div className="flex flex-col truncate">
                        <span className="truncate text-sm font-medium text-foreground">
                            {cliente.nome}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">
                            {cliente.cpf || "CPF não informado"}
                        </span>
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-muted-foreground transition-colors group-hover:bg-background group-hover:text-primary"
                    onClick={() => setAberto(true)}
                    title="Ver detalhes completos"
                >
                    <HugeiconsIcon icon={EyeIcon} className="h-5 w-5" />
                </Button>
            </div>

            {/* MODAL: Detalhes Ricos */}
            <Dialog open={aberto} onOpenChange={setAberto}>
                <DialogContent className="max-w-lg p-0 gap-0 overflow-hidden outline-none">

                    {/* Header com Fundo Diferenciado */}
                    <DialogHeader className="bg-muted/30 p-6 pb-8 border-b">
                        <div className="flex flex-col items-center text-center gap-3">
                            <Avatar className="h-20 w-20 border-4 border-background shadow-sm">
                                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                                    {iniciais}
                                </AvatarFallback>
                            </Avatar>
                            <div className="space-y-1">
                                <DialogTitle className="text-xl font-semibold tracking-tight">
                                    {cliente.nome}
                                </DialogTitle>
                                <DialogDescription className="flex items-center justify-center gap-2">
                                    <Badge variant="outline" className="font-normal bg-background/50">
                                        Cliente Ativo
                                    </Badge>
                                </DialogDescription>
                            </div>
                        </div>
                    </DialogHeader>

                    {/* Corpo com Grid de Informações */}
                    <div className="p-6 space-y-6">

                        {/* Seção 1: Dados Pessoais */}
                        <div className="space-y-3">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                <User className="w-3.5 h-3.5" /> Dados Pessoais
                            </h4>

                            <div className="grid grid-cols-2 gap-4">
                                <InfoItem
                                    label="CPF / Documento"
                                    value={cliente.cpf}
                                    icon={CreditCard}
                                    canCopy
                                />
                                <InfoItem
                                    label="Telefone / Whatsapp"
                                    value={cliente.telefone}
                                    icon={Phone}
                                    canCopy
                                />
                            </div>
                        </div>

                        <Separator />

                        {/* Seção 2: Endereços */}
                        <div className="space-y-3">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                <MapPin className="w-3.5 h-3.5" /> Localização
                            </h4>

                            <div className="grid gap-3">
                                <div className="rounded-lg border bg-card p-3 shadow-sm">
                                    <p className="text-[10px] font-semibold uppercase text-muted-foreground mb-1">
                                        Endereço Residencial
                                    </p>
                                    <p className="text-sm text-foreground leading-relaxed">
                                        {cliente.enderecoResidencial || "—"}
                                    </p>
                                </div>

                                {cliente.localEntrega && (
                                    <div className="rounded-lg border border-blue-100 bg-blue-50/50 p-3 dark:bg-blue-950/20 dark:border-blue-900/50">
                                        <p className="text-[10px] font-semibold uppercase text-blue-600 dark:text-blue-400 mb-1">
                                            Local de Entrega
                                        </p>
                                        <p className="text-sm text-foreground leading-relaxed">
                                            {cliente.localEntrega}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <DialogFooter className="bg-muted/30 p-4 border-t sm:justify-between items-center">
                        <p className="text-xs text-muted-foreground pl-2 hidden sm:block">
                            ID: <span className="font-mono">{cliente.id || "N/A"}</span>
                        </p>
                        <Button variant="outline" onClick={() => setAberto(false)}>
                            Fechar
                        </Button>
                    </DialogFooter>

                </DialogContent>
            </Dialog>
        </>
    );
}

// Subcomponente para manter o código limpo (DRY)
function InfoItem({
    label,
    value,
    icon: Icon,
    canCopy
}: {
    label: string;
    value?: string | null;
    icon: any;
    canCopy?: boolean;
}) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (!value) return;
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        toast.success("Copiado para área de transferência");
    };

    return (
        <div className="group flex items-start gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Icon className="h-4 w-4" />
            </div>
            <div className="flex-1 space-y-0.5 min-w-0">
                <p className="text-xs font-medium text-muted-foreground">{label}</p>
                <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground truncate">
                        {value || "—"}
                    </p>
                    {value && canCopy && (
                        <button
                            onClick={handleCopy}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary focus:opacity-100 focus:outline-none"
                            title="Copiar"
                        >
                            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}