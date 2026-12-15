import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage/HomePage";
import { isPtPublished } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata() {
  // also here, or the browser replaces the 404 metadata with this page's
  if (!isPtPublished()) notFound();
  return buildMetadata("pt", "home");
}

export default function PtPage() {
  if (!isPtPublished()) notFound();
  return <HomePage locale="pt" />;
}
