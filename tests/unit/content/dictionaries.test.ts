import { describe, expect, it } from "vitest";
import { getDictionary } from "@/content";
import { PROJECT_LINKS, SITE } from "@/content/site";

const en = getDictionary("en");
const pt = getDictionary("pt");

/** Replaces every leaf with its type, so two dictionaries can be compared by structure alone. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, shape(child)]));
  }
  return typeof value;
}

function allStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (value !== null && typeof value === "object") return Object.values(value).flatMap(allStrings);
  return [];
}

function projectTags(slug: string) {
  return en.work.projects.find((project) => project.slug === slug)?.tags;
}

describe("dictionaries", () => {
  it("pt mirrors en", () => {
    expect(shape(pt)).toEqual(shape(en));
    expect(en.hero.words).toHaveLength(5);
    expect(pt.hero.words).toHaveLength(5);
  });

  it.each([
    ["en", en],
    ["pt", pt],
  ])("no placeholders (%s)", (_locale, dict) => {
    const strings = allStrings(dict);
    expect(strings.length).toBeGreaterThan(0);
    for (const text of strings) {
      expect(text).not.toMatch(/\[|\bTODO:|stack\?/);
      expect(text).not.toContain("Case study");
      expect(text).not.toContain("Spot reserved");
      expect(text).not.toContain("how it works, no client names");
    }
  });

  it("no dashes anywhere in the copy", () => {
    expect(JSON.stringify(en)).not.toMatch(/[—–]/);
    expect(JSON.stringify(pt)).not.toMatch(/[—–]/);
  });

  it("exact facts", () => {
    expect(en.hero.words).toEqual(["products", "websites", "apps", "AI agents", "stores"]);
    expect(pt.hero.words).toEqual(["produtos", "sites", "apps", "agentes de IA", "lojas"]);
    expect(pt.hero.lead).toBe("Eu construo");
    expect(pt.hero.tail).toBe("que vendem.");
    expect(en.journey.items.map((item) => item.when)).toEqual([
      "MAR 2026 → NOW",
      "2025 → NOW",
      "MAR 2025 → JUN 2026",
      "2024 → 2026",
      "2023 → 2027",
      "2019 → NOW",
    ]);
    expect(en.about.stats.map((stat) => stat.value)).toEqual(["3", "30+", "2019"]);
  });

  it("does not date software work from 2019, when the video work started", () => {
    expect(en.hero.strip[2]).toBe("WORKING WITH CLIENTS SINCE 2019");
    expect(pt.hero.strip[2]).toBe("ATENDENDO CLIENTES DESDE 2019");
    expect(en.about.paragraphs[0]).toContain("I started behind the camera in 2019");
    expect(pt.about.paragraphs[0]).toContain("Comecei atrás da câmera em 2019");
  });

  it("credits the 30+ clients to FlowIA everywhere", () => {
    for (const { hero, about, work } of [en, pt]) {
      expect(hero.strip[1]).toMatch(/30.* FLOWIA$/);
      expect(about.stats[1].value).toBe(work.flowia.stat.value);
      expect(about.stats[1].label).toMatch(/FlowIA$/);
    }
  });

  it("numbers the visible section labels in order", () => {
    for (const { skills, about, journey } of [en, pt]) {
      const numbers = [skills, about, journey].map(({ label }) => label.slice(0, 4));
      expect(numbers).toEqual(["(01)", "(02)", "(03)"]);
    }
  });

  it("asks for no keyboard shortcut when a copy fails, since phones have none", () => {
    for (const { contact } of [en, pt]) expect(contact.copyFailed).not.toMatch(/⌘|ctrl/i);
  });

  it("hidden unconfirmed tags", () => {
    expect(projectTags("lojaviana")).toEqual(["Supabase", "AI agent", "WhatsApp", "SEO"]);
    expect(projectTags("bonamama")).toEqual(["Catalog", "WhatsApp", "Branding"]);
  });
});

describe("site facts", () => {
  it("exposes the exact contact details and project links", () => {
    expect(SITE).toEqual({
      name: "Duda Gomes",
      email: "eduardafariasgo@gmail.com",
      github: "https://github.com/DudaGomes",
      linkedin: "https://www.linkedin.com/in/mariaeduardafg/",
    });
    expect(PROJECT_LINKS.lojaviana.url).toBe("https://lojaviana.com/");
    expect(PROJECT_LINKS.danielleosorio.url).toBe("https://www.danielleosorio.com.br/");
    expect(PROJECT_LINKS.bonamama.url).toBe("https://www.bonamama.com.br/");
  });
});
