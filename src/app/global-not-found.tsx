import type { Metadata } from "next";
import { NotFoundContent, NOT_FOUND_TITLE } from "@/components/NotFoundContent/NotFoundContent";
import { RootShell } from "@/components/RootShell/RootShell";

export const metadata: Metadata = { title: NOT_FOUND_TITLE };

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFoundContent />
    </RootShell>
  );
}
