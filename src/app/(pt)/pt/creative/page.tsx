import { notFound } from "next/navigation";
import { isPtPublished } from "@/i18n/config";

export default function PtCreativePage() {
  if (!isPtPublished()) notFound();
  return <main>Em breve</main>;
}
