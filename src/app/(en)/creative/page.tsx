import { CreativeComingSoon } from "@/components/CreativeComingSoon/CreativeComingSoon";
import { buildMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return buildMetadata("en", "creative");
}

export default function CreativePage() {
  return <CreativeComingSoon locale="en" />;
}
