import type { Metadata } from "next";
import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell/RootShell";
import { htmlLang } from "@/i18n/config";

export const metadata: Metadata = { title: "Duda Gomes" };

export default function PtLayout({ children }: { children: ReactNode }) {
  return <RootShell lang={htmlLang("pt")}>{children}</RootShell>;
}
