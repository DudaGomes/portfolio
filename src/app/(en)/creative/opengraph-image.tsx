import { renderOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Duda Gomes: I build products that sell.";

export default function OpengraphImage() {
  return renderOgImage("en");
}
