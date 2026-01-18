"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/components/auth/auth-provider";
import { ProfileSection } from "./profile-section";
import { SecuritySection } from "./security-section";

type ProfileData = {
    nome: string;
    email: string;
    telefone: string;
    cargo: string;
    bio: string;
    avatar: string;
};

export function ConfiguracoesScreen() {
    const { user } = useAuth(); // vem do login (id, nome, email, etc.)
    const [isEditing, setIsEditing] = useState(false);

    const [profileData, setProfileData] = useState<ProfileData>({
        nome: "",
        email: "",
        telefone: "",
        cargo: "",
        bio: "",
        avatar: "/diverse-avatars.png",
    });

    // Preenche com dados do usuário logado quando carregar
    useEffect(() => {
        if (!user) return;

        setProfileData(prev => ({
            ...prev,
            nome: user.nome ?? prev.nome,
            email: user.email ?? prev.email,
            // telefone, cargo, bio você vai popular depois que o backend devolver
        }));
    }, [user]);

    const handleSave = async () => {
        // aqui depois entra o PUT /users/me ou similar
        console.log("Salvar perfil (mock):", profileData);
        setIsEditing(false);
    };

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="mx-auto max-w-5xl space-y-8">
                {/* Header */}
                <div>
                    <h1 className="mb-2 text-4xl font-bold text-foreground">
                        Configurações
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Gerencie suas informações pessoais e preferências da conta
                    </p>
                </div>

                <ProfileSection
                    isEditing={isEditing}
                    onStartEdit={() => setIsEditing(true)}
                    onCancelEdit={() => setIsEditing(false)}
                    onSave={handleSave}
                    profileData={profileData}
                    setProfileData={setProfileData}
                />

                <SecuritySection />
            </div>
        </div>
    );
}
