import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell/RootShell";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return buildMetadata("en", "home");
}

export default function EnLayout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
