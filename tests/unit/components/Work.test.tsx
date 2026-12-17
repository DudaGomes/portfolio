import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SHOWCASE_QUERY } from "@/components/ProjectShowcase/ProjectShowcase";
import { Work } from "@/components/Work/Work";
import { en } from "@/content/en";
import shots from "@/content/shots.json";

const dict = en.work;

const expected = [
  { name: "Loja Viana", url: "https://lojaviana.com/", host: "lojaviana.com" },
  {
    name: "Danielle Osorio",
    url: "https://www.danielleosorio.com.br/",
    host: "danielleosorio.com.br",
  },
  { name: "Bona Mama", url: "https://www.bonamama.com.br/", host: "bonamama.com.br" },
];

describe("Work", () => {
  it("is the work section, with the projects in order", () => {
    const { container } = render(<Work dict={dict} />);
    expect(container.querySelector("section#work")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual([
      dict.label,
    ]);
    const names = screen
      .getAllByRole("article")
      .map((article) => within(article).getByRole("heading", { level: 3 }).textContent);
    expect(names).toEqual(expected.map(({ name }) => name));
  });

  it.each(expected.map((site, index) => ({ ...site, index })))(
    "tells the story of $name and links to the live site",
    ({ index, url, host }) => {
      render(<Work dict={dict} />);
      const project = dict.projects[index];
      const article = within(screen.getAllByRole("article")[index]);

      for (const text of [project.kind, project.challenge, project.built, project.result]) {
        expect(article.getByText(text)).toBeInTheDocument();
      }
      for (const tag of project.tags) expect(article.getByText(tag)).toBeInTheDocument();
      expect(article.getByText(`0${index + 1} / 03`)).toBeInTheDocument();
      expect(article.getByText(host)).toBeInTheDocument();

      const link = article.getByRole("link", { name: "Visit site ↗" });
      expect(link).toHaveAttribute("href", url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");

      const shot = shots[project.slug];
      const image = article.getByRole("img", { name: project.shotAlt });
      expect(image).toHaveAttribute("src", shot.src);
      expect(image).toHaveAttribute("loading", "lazy");
      expect(image).toHaveAttribute("width", String(shot.width));
      expect(image).toHaveAttribute("height", String(shot.height));
    },
  );

  it("has no case study links", () => {
    render(<Work dict={dict} />);
    expect(screen.queryByText(/case study/i)).toBeNull();
  });

  it("ends with what is coming next", () => {
    render(<Work dict={dict} />);
    for (const { label, title, body } of dict.soon) {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
      expect(screen.getByText(label)).toBeInTheDocument();
      expect(screen.getByText(body)).toBeInTheDocument();
    }
  });

  it.each(["ProjectShowcase", "Work"])(
    "%s styles switch layout on the same media query as the script",
    (name) => {
      const css = readFileSync(`src/components/${name}/${name}.module.css`, "utf8");
      expect(css).toContain(`@media ${SHOWCASE_QUERY} {`);
    },
  );
});
