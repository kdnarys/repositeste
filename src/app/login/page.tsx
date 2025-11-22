import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#E8F5E9] via-[#E3F2FD] to-[#F1F8E9] p-4">
            <div className="w-full max-w-6xl">
                <div className="grid overflow-hidden rounded-[32px] bg-white shadow-2xl lg:grid-cols-2">
                    {/* Left side - Login form */}
                    <div className="flex items-center justify-center bg-[#FAFAFA] p-8 lg:p-16">
                        <LoginForm />
                    </div>

                    {/* Right side - Branding with organic shapes background */}
                    <div className="relative hidden items-center justify-center overflow-hidden bg-gradient-to-br from-[#B2DFDB] via-[#C5E1A5] to-[#B2DFDB] p-12 lg:flex">
                        {/* Decorative organic shapes */}
                        <div className="absolute inset-0 opacity-30">
                            <div className="absolute right-0 top-0 h-96 w-96 bg-white/40 blur-2xl rounded-[40%_60%_70%_30%/50%_60%_40%_50%]" />
                            <div className="absolute bottom-0 left-0 h-80 w-80 bg-white/30 blur-2xl rounded-[60%_40%_30%_70%/60%_30%_70%_40%]" />
                        </div>

                        {/* Content */}
                        <div className="relative z-10 max-w-lg space-y-8 text-center">
                            {/* Illustration placeholder */}
                            <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-3xl bg-white/80 shadow-lg backdrop-blur">
                                <svg
                                    className="h-24 w-24 text-[#5D4E37]"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                            </div>

                            <div className="space-y-4">
                                <h1 className="text-balance text-5xl font-bold leading-tight text-[#37474F]">
                                    Portal de Locações
                                </h1>
                                <p className="text-pretty text-xl leading-relaxed text-[#546E7A]">
                                    Transforme a <span className="font-semibold">Gestão</span> com <br />
                                    Controle Inteligente
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
