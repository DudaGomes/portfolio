import { notFound } from "next/navigation";
import { isPtPublished } from "@/i18n/config";

export default function PtPage() {
  if (!isPtPublished()) notFound();
  return <main>Ola</main>;
}
