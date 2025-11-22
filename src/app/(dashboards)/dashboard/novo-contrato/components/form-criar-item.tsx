"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

type Props = {
    onCriar: (dados: { nome: string; preco: number; icone?: string }) => void;
    onRestaurarPadrao: () => void;
};

export function FormCriarItem({ onCriar, onRestaurarPadrao }: Props) {
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState<number | "">("");
    const [icone, setIcone] = useState("");

    return (
        <div className="mb-6 p-4 rounded-lg bg-muted/30 grid md:grid-cols-3 gap-3">
            <div>
                <Label>Nome</Label>
                <Input
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="h-12 rounded-2xl"
                />
            </div>

            <div>
                <Label>Preço (R$)</Label>
                <Input
                    type="number"
                    value={preco === "" ? "" : String(preco)}
                    onChange={(e) =>
                        setPreco(e.target.value === "" ? "" : Number(e.target.value))
                    }
                    className="h-12 rounded-2xl"
                />
            </div>

            <div>
                <Label>Ícone (opcional)</Label>
                <Input
                    value={icone}
                    onChange={(e) => setIcone(e.target.value)}
                    className="h-12 rounded-2xl"
                />
            </div>

            <div className="md:col-span-3 flex gap-3 pt-2">
                <Button
                    onClick={() => {
                        try {
                            onCriar({ nome, preco: Number(preco), icone });
                            setNome("");
                            setPreco("");
                            setIcone("");
                        } catch (e: any) {
                            alert(e.message);
                        }
                    }}
                >
                    Criar Item
                </Button>

                <Button
                    variant="outline"
                    onClick={() => {
                        setNome("");
                        setPreco("");
                        setIcone("");
                    }}
                >
                    Limpar
                </Button>

                <Button variant="ghost" onClick={onRestaurarPadrao}>
                    Restaurar Padrão
                </Button>
            </div>
        </div>
    );
}
