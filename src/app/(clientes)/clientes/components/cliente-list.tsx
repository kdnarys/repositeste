"use client";

import { useState } from "react";
import { Search, Trash2, Phone, MapPin, MessageCircle } from "lucide-react";
import type { Cliente } from "@/services/clientes";
import { useToast } from "@/hooks/use-toast";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type Props = {
    clientes: Cliente[];
    loading: boolean;
    onDelete?: (id: number) => Promise<void> | void; // vem do hook
};

export function ClienteList({ clientes, loading, onDelete }: Props) {
    const { toastSuccess, toastError } = useToast();
    const [search, setSearch] = useState("");
    const [clienteToDelete, setClienteToDelete] = useState<Cliente | null>(null);
    const [deleting, setDeleting] = useState(false);

    const filteredClientes = clientes.filter(
        (c) =>
            c.nome.toLowerCase().includes(search.toLowerCase()) ||
            c.cpf?.includes(search),
    );

    const handleDelete = async () => {
        if (!clienteToDelete || !onDelete) return;

        setDeleting(true);
        try {
            await onDelete(clienteToDelete.id); // <- aqui entra o remove do hook
            toastSuccess({ title: "Cliente excluído com sucesso." });
        } catch (error) {
            toastError({ title: "Erro ao excluir", description: "Tente novamente." });
        } finally {
            setDeleting(false);
            setClienteToDelete(null);
        }
    };

    const getInitials = (name: string) => name.substring(0, 2).toUpperCase();

    return (
        <div className="space-y-4">
            {/* Barra de Busca */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Buscar clientes por nome ou CPF..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 h-11 rounded-xl bg-white shadow-sm border-slate-200"
                />
            </div>

            <Card className="shadow-sm border-slate-200/60 bg-slate-50/50">
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg text-slate-800 flex items-center justify-between">
                        <span>Lista de Clientes</span>
                        <span className="text-sm font-normal text-muted-foreground bg-white px-2 py-1 rounded-md border">
                            Total: {filteredClientes.length}
                        </span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center py-10 text-muted-foreground">
                            Carregando clientes...
                        </div>
                    ) : filteredClientes.length === 0 ? (
                        <div className="text-center py-10 text-muted-foreground">
                            Nenhum cliente encontrado.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                            {filteredClientes.map((c) => (
                                <div
                                    key={c.id}
                                    className="group relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:shadow-md hover:border-primary/20"
                                >
                                    {/* Header do Card */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-10 w-10 border border-slate-100">
                                                <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                                                    {getInitials(c.nome)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p
                                                    className="font-semibold text-slate-800 leading-tight line-clamp-1"
                                                    title={c.nome}
                                                >
                                                    {c.nome}
                                                </p>
                                                <p className="text-xs text-slate-500 font-mono mt-0.5">
                                                    {c.cpfFormatado || "CPF n/d"}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Ações */}
                                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-red-500 hover:bg-red-50 hover:text-red-600"
                                                onClick={() => setClienteToDelete(c)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Detalhes */}
                                    <div className="space-y-2 text-xs text-slate-600 mt-1">
                                        {c.telefoneFormatado && (
                                            <div className="flex items-center gap-2">
                                                <Phone className="h-3.5 w-3.5 text-slate-400" />
                                                <span>{c.telefoneFormatado}</span>
                                                <a
                                                    href={`https://wa.me/55${c.telefone?.replace(/\D/g, "")}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="ml-auto text-green-600 hover:text-green-700"
                                                >
                                                    <MessageCircle className="h-3.5 w-3.5" />
                                                </a>
                                            </div>
                                        )}
                                        <div className="flex items-start gap-2">
                                            <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                                            <span className="line-clamp-2">
                                                {c.enderecoResidencial || "Endereço não informado"}
                                                {c.bairroDescricao && (
                                                    <span className="font-medium text-slate-700">
                                                        , {c.bairroDescricao}
                                                    </span>
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Dialogo de Exclusão */}
            <AlertDialog
                open={!!clienteToDelete}
                onOpenChange={(open) => !open && !deleting && setClienteToDelete(null)}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Excluir Cliente?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Você tem certeza que deseja excluir{" "}
                            <strong>{clienteToDelete?.nome}</strong>? Esta ação não pode ser
                            desfeita e removerá o cliente do sistema.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleting}>
                            Cancelar
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={(e) => {
                                e.preventDefault();
                                void handleDelete();
                            }}
                            className="bg-red-600 hover:bg-red-700 text-white"
                            disabled={deleting || !onDelete}
                        >
                            {deleting ? "Excluindo..." : "Sim, Excluir"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
