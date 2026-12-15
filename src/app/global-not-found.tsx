import type { Metadata } from "next";
import { NotFoundContent } from "@/components/NotFoundContent/NotFoundContent";
import { RootShell } from "@/components/RootShell/RootShell";
import { en } from "@/content/en";

export const metadata: Metadata = { title: en.notFound.title };

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFoundContent />
    </RootShell>
  );
}
