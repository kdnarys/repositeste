import "./globals.css";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";

import { ProtectedLayout } from "@/components/protected-layout";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sistema de Locações",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={poppins.variable}>
        <ProtectedLayout>{children}</ProtectedLayout>
      </body>
    </html>
  );
}
