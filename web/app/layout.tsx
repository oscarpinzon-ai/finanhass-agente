import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "ColRed Seguros | Compra tu SOAT en menos de 2 minutos",
  description:
    "Cotiza y compra tu SOAT 100% digital, válido en todo Colombia, con registro automático y entrega inmediata.",
};

export const viewport: Viewport = {
  themeColor: "#00C853",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
