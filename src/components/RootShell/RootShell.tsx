import type { ReactNode } from "react";
import { Archivo, Inter, JetBrains_Mono, Permanent_Marker } from "next/font/google";
import "@/app/globals.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });
const hand = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-hand" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const fontVariables = [display, hand, body, mono].map((f) => f.variable).join(" ");

export function RootShell({
  lang,
  children,
}: {
  lang: "en" | "pt-BR";
  children: ReactNode;
}) {
  return (
    // data-scroll-behavior: Next.js jumps, rather than smooth-scrolls, when changing pages
    <html lang={lang} className={fontVariables} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
