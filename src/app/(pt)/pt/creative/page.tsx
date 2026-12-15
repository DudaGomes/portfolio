import { notFound } from "next/navigation";
import { CreativeComingSoon } from "@/components/CreativeComingSoon/CreativeComingSoon";
import { isPtPublished } from "@/i18n/config";

export default function PtCreativePage() {
  if (!isPtPublished()) notFound();
  return <CreativeComingSoon locale="pt" />;
}
