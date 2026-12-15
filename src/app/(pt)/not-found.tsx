import { NotFoundContent } from "@/components/NotFoundContent/NotFoundContent";
import { notFoundMetadata } from "@/lib/metadata";

export const metadata = notFoundMetadata;

export default function PtNotFound() {
  return <NotFoundContent />;
}
