"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

export function SecuritySection() {
    return (
        <Card className="overflow-hidden rounded-3xl border-2 border-border shadow-sm">
            <CardHeader className="bg-gradient-to-br from-primary/5 via-destructive/5 to-accent/5">
                <CardTitle className="mb-2 text-2xl font-bold text-foreground">
                    Segurança
                </CardTitle>
                <CardDescription className="text-base">
                    Gerencie sua senha e opções de segurança da conta
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6 p-8">
                <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-2xl border-2 border-border bg-muted/30 p-6">
                        <div className="space-y-1">
                            <h3 className="flex items-center gap-2 font-semibold text-foreground">
                                <svg
                                    className="h-5 w-5 text-accent"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                    />
                                </svg>
                                Senha
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Última alteração há 3 meses
                            </p>
                        </div>

                        <Button
                            type="button"
                            variant="outline"
                            className="gap-2 rounded-2xl border-2 bg-transparent"
                        >
                            Alterar Senha
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
