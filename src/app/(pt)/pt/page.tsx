import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage/HomePage";
import { isPtPublished } from "@/i18n/config";

export default function PtPage() {
  if (!isPtPublished()) notFound();
  return <HomePage locale="pt" />;
}
