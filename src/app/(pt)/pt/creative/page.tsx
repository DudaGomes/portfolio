import { notFound } from "next/navigation";
import { CreativeComingSoon } from "@/components/CreativeComingSoon/CreativeComingSoon";
import { isPtPublished } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata() {
  // also here, or the browser replaces the 404 metadata with this page's
  if (!isPtPublished()) notFound();
  return buildMetadata("pt", "creative");
}

export default function PtCreativePage() {
  if (!isPtPublished()) notFound();
  return <CreativeComingSoon locale="pt" />;
}
