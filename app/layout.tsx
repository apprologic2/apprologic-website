import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "../content/site";

// Eine Schrift für Überschriften und Fließtext: Inter (variabel, alle Strichstärken).
// next/font lädt sie beim Build herunter und liefert sie selbst aus (keine Google-Anfrage im Browser).
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

// Titel der Startseite (höchstens ca. 60 Zeichen, damit Google ihn nicht abschneidet)
export const siteTitle = "Service Pacemaker: After-Sales-Plattform für Maschinenbauer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: siteTitle, template: "%s | ApproLogic" },
  description: "Service Pacemaker: After-Sales-Plattform und Kundenportal für den Maschinenbau. Dokumentation mit KI, Serviceanfragen, Wartung und Ersatzteile.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
