import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell/RootShell";
import { htmlLang } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return buildMetadata("pt", "home");
}

export default function PtLayout({ children }: { children: ReactNode }) {
  return <RootShell lang={htmlLang("pt")}>{children}</RootShell>;
}
