import { NotFoundContent } from "@/components/NotFoundContent/NotFoundContent";
import { RootShell } from "@/components/RootShell/RootShell";
import { notFoundMetadata } from "@/lib/metadata";

export const metadata = notFoundMetadata;

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <NotFoundContent />
    </RootShell>
  );
}
