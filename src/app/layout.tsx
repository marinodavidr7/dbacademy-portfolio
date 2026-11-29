import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans, IBM_Plex_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "DB Academy Portfolio — Portafolios de Ingeniería y Datos",
  description:
    "Diseña y publica tu portafolio profesional de DB Academy con proyectos técnicos, certificados verificados y perfil público.",
  openGraph: {
    title: "DB Academy Portfolio — Portafolios de Ingeniería y Datos",
    description:
      "Diseña y publica tu portafolio profesional de DB Academy con proyectos técnicos, certificados verificados y perfil público.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${plusJakarta.variable} ${dmSans.variable} ${ibmPlexMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--paper)] text-[var(--text)] selection:bg-[var(--gold)]/30 selection:text-[var(--ink-900)]">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
