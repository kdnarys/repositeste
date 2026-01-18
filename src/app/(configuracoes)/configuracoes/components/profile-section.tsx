"use client";

import type { Dispatch, SetStateAction } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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

type ProfileData = {
    nome: string;
    email: string;
    telefone: string;
    cargo: string;
    bio: string;
    avatar: string;
};

type Props = {
    isEditing: boolean;
    onStartEdit: () => void;
    onCancelEdit: () => void;
    onSave: () => void;
    profileData: ProfileData;
    setProfileData: Dispatch<SetStateAction<ProfileData>>;
};

export function ProfileSection({
    isEditing,
    onStartEdit,
    onCancelEdit,
    onSave,
    profileData,
    setProfileData,
}: Props) {
    const initials =
        profileData.nome
            ?.split(" ")
            .filter(Boolean)
            .map(n => n[0])
            .join("")
            .toUpperCase() || "U";

    return (
        <Card className="overflow-hidden rounded-3xl border-2 border-border shadow-sm">
            <CardHeader className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 pb-8">
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle className="mb-2 text-2xl font-bold text-foreground">
                            Perfil
                        </CardTitle>
                        <CardDescription className="text-base">
                            Atualize suas informações pessoais e foto de perfil
                        </CardDescription>
                    </div>

                    {!isEditing ? (
                        <Button
                            onClick={onStartEdit}
                            variant="outline"
                            className="gap-2 rounded-2xl border-2"
                        >
                            <svg
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                />
                            </svg>
                            Editar
                        </Button>
                    ) : (
                        <div className="flex gap-2">
                            <Button
                                type="button"
                                onClick={onCancelEdit}
                                variant="outline"
                                className="rounded-2xl border-2"
                            >
                                Cancelar
                            </Button>
                            <Button
                                type="button"
                                onClick={onSave}
                                className="gap-2 rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90"
                            >
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                                Salvar
                            </Button>
                        </div>
                    )}
                </div>
            </CardHeader>

            <CardContent className="space-y-8 p-8">
                <div className="flex items-start gap-8">
                    {/* Avatar */}
                    <div className="flex flex-col items-center gap-4">
                        <Avatar className="h-32 w-32 rounded-3xl shadow-lg ring-4 ring-accent/10">
                            <AvatarImage
                                src={profileData.avatar || "/placeholder.svg"}
                                alt={profileData.nome || "Avatar"}
                            />
                            <AvatarFallback className="rounded-3xl bg-gradient-to-br from-primary to-accent text-3xl font-bold text-white">
                                {initials}
                            </AvatarFallback>
                        </Avatar>

                        {isEditing && (
                            <Button
                                type="button"
                                variant="outline"
                                className="gap-2 rounded-2xl bg-transparent text-sm"
                            >
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />
                                </svg>
                                Alterar Foto
                            </Button>
                        )}
                    </div>

                    {/* Campos */}
                    <div className="flex-1 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label
                                    htmlFor="nome"
                                    className="text-sm font-semibold text-foreground"
                                >
                                    Nome Completo
                                </Label>
                                <Input
                                    id="nome"
                                    value={profileData.nome}
                                    onChange={e =>
                                        setProfileData(prev => ({
                                            ...prev,
                                            nome: e.target.value,
                                        }))
                                    }
                                    disabled={!isEditing}
                                    className="h-12 rounded-2xl border-2 disabled:bg-muted/30 disabled:opacity-100"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="cargo"
                                    className="text-sm font-semibold text-foreground"
                                >
                                    Cargo
                                </Label>
                                <Input
                                    id="cargo"
                                    value={profileData.cargo}
                                    onChange={e =>
                                        setProfileData(prev => ({
                                            ...prev,
                                            cargo: e.target.value,
                                        }))
                                    }
                                    disabled={!isEditing}
                                    className="h-12 rounded-2xl border-2 disabled:bg-muted/30 disabled:opacity-100"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label
                                    htmlFor="email"
                                    className="text-sm font-semibold text-foreground"
                                >
                                    E-mail
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={profileData.email}
                                    onChange={e =>
                                        setProfileData(prev => ({
                                            ...prev,
                                            email: e.target.value,
                                        }))
                                    }
                                    disabled={!isEditing}
                                    className="h-12 rounded-2xl border-2 disabled:bg-muted/30 disabled:opacity-100"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="telefone"
                                    className="text-sm font-semibold text-foreground"
                                >
                                    Telefone
                                </Label>
                                <Input
                                    id="telefone"
                                    type="tel"
                                    value={profileData.telefone}
                                    onChange={e =>
                                        setProfileData(prev => ({
                                            ...prev,
                                            telefone: e.target.value,
                                        }))
                                    }
                                    disabled={!isEditing}
                                    className="h-12 rounded-2xl border-2 disabled:bg-muted/30 disabled:opacity-100"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label
                                htmlFor="bio"
                                className="text-sm font-semibold text-foreground"
                            >
                                Biografia
                            </Label>
                            <Textarea
                                id="bio"
                                value={profileData.bio}
                                onChange={e =>
                                    setProfileData(prev => ({
                                        ...prev,
                                        bio: e.target.value,
                                    }))
                                }
                                disabled={!isEditing}
                                rows={3}
                                className="resize-none rounded-2xl border-2 disabled:bg-muted/30 disabled:opacity-100"
                            />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
