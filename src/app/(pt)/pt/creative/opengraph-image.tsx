import { renderOgImage } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Duda Gomes: Eu construo produtos que vendem.";

export default function OpengraphImage() {
  return renderOgImage("pt");
}
