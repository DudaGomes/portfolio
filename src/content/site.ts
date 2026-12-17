import type { ProjectSlug } from "./types";

export const SITE = {
  name: "Duda Gomes",
  email: "eduardafariasgo@gmail.com",
  github: "https://github.com/DudaGomes",
  linkedin: "https://www.linkedin.com/in/mariaeduardafg/",
} as const;

export const FLOWIA_URL = "https://flowia.ia.br/";

export const PROJECT_LINKS: Record<ProjectSlug, { url: string; host: string }> = {
  lojaviana: { url: "https://lojaviana.com/", host: "lojaviana.com" },
  danielleosorio: { url: "https://www.danielleosorio.com.br/", host: "danielleosorio.com.br" },
  bonamama: { url: "https://www.bonamama.com.br/", host: "bonamama.com.br" },
};
