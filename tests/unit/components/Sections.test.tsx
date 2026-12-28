import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { About } from "@/components/About/About";
import { Journey } from "@/components/Journey/Journey";
import { Skills } from "@/components/Skills/Skills";
import { en } from "@/content/en";
import shots from "@/content/shots.json";

const headings = () =>
  screen.getAllByRole("heading").map((el) => ({ level: el.tagName, text: el.textContent }));

describe("Skills", () => {
  const dict = en.skills;

  it("is the skills section, with one heading per card", () => {
    const { container } = render(<Skills dict={dict} />);
    expect(container.querySelector("section#skills")).toBeInTheDocument();
    expect(screen.getByText(dict.label)).toBeInTheDocument();
    expect(screen.getByText(dict.intro)).toBeInTheDocument();
    expect(headings()).toEqual([
      { level: "H2", text: "Engineering, productand market sense." },
      { level: "H3", text: "PRODUCT & STRATEGY" },
      { level: "H3", text: "ENGINEERING" },
      { level: "H3", text: "CREATIVE & MARKETING" },
    ]);
  });

  it("leads with product and strategy", () => {
    render(<Skills dict={dict} />);
    const main = within(screen.getAllByRole("article")[0]);
    expect(main.getByRole("heading", { name: "PRODUCT & STRATEGY" })).toBeInTheDocument();

    const items = main.getAllByRole("listitem");
    expect(items).toHaveLength(5);
    expect(within(items[0]).getByText("Product architecture")).toBeInTheDocument();
    expect(within(items[4]).getByText("Development strategy")).toBeInTheDocument();
    dict.main.items.forEach(({ name, desc }, index) => {
      expect(within(items[index]).getByText(name)).toBeInTheDocument();
      expect(within(items[index]).getByText(desc)).toBeInTheDocument();
    });
    expect(main.getByText("↳ marketing helps me here every day")).toBeInTheDocument();
  });

  it("has a card with chips for each of the other two areas", () => {
    render(<Skills dict={dict} />);
    const cards = screen.getAllByRole("article").slice(1);
    expect(cards).toHaveLength(2);
    expect(within(cards[0]).getByText("Django")).toBeInTheDocument();
    dict.cards.forEach(({ chips, body }, index) => {
      const card = within(cards[index]);
      expect(card.getAllByRole("listitem").map((chip) => chip.textContent)).toEqual(chips);
      expect(card.getByText(body)).toBeInTheDocument();
    });
  });
});

describe("About", () => {
  const dict = en.about;

  it("is the about section, with her story", () => {
    const { container } = render(<About dict={dict} />);
    expect(container.querySelector("section#about")).toBeInTheDocument();
    expect(screen.getByText(dict.label)).toBeInTheDocument();
    expect(headings()).toEqual([
      { level: "H2", text: "Bringing marketingand code together." },
    ]);
    for (const paragraph of dict.paragraphs) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });

  it("shows the photo without lazy loading", () => {
    render(<About dict={dict} />);
    const photo = screen.getByRole("img", { name: "Presenting my research at SIUFPI 2026" });
    expect(photo.getAttribute("src")).toContain("/about/duda");
    expect(photo).toHaveAttribute("width", String(shots.about.width));
    expect(photo).toHaveAttribute("height", String(shots.about.height));
    expect(photo).not.toHaveAttribute("loading", "lazy");
    expect(screen.getByText(dict.photoTag)).toBeInTheDocument();
    expect(screen.getByText(dict.location)).toBeInTheDocument();
  });

  it("shows the three stats, each with its label", () => {
    render(<About dict={dict} />);
    const stats = within(screen.getAllByRole("list")[0]).getAllByRole("listitem");
    expect(stats).toHaveLength(3);
    ["3", "30+", "2019"].forEach((value, index) => {
      expect(within(stats[index]).getByText(value)).toBeInTheDocument();
      expect(within(stats[index]).getByText(dict.stats[index].label)).toBeInTheDocument();
    });
  });

  it("shows four notification cards, with the last one dimmed", () => {
    render(<About dict={dict} />);
    const cards = within(screen.getAllByRole("list")[1]).getAllByRole("listitem");
    expect(cards).toHaveLength(4);
    dict.notes.forEach(({ initials, name, text, status, color }, index) => {
      const card = within(cards[index]);
      for (const content of [name, text, status]) {
        expect(card.getByText(content)).toBeInTheDocument();
      }
      expect(card.getByText(initials)).toHaveStyle({ backgroundColor: color });
    });
    expect(cards.map((card) => card.getAttribute("data-dim"))).toEqual([null, null, null, "true"]);
  });
});

describe("Journey", () => {
  const dict = en.journey;

  function renderJourney() {
    const { container } = render(<Journey dict={dict} />);
    return { container, entries: [...container.querySelectorAll<HTMLElement>("ol > li")] };
  }

  it("is the journey section, with one heading per entry", () => {
    const { container } = renderJourney();
    expect(container.querySelector("section#journey")).toBeInTheDocument();
    expect(screen.getByText(dict.label)).toBeInTheDocument();
    expect(headings()).toEqual([
      { level: "H2", text: "My path throughtech and marketing." },
      ...dict.items.map(({ title }) => ({ level: "H3", text: title })),
    ]);
  });

  it("lists the six entries in order, each with its own text", () => {
    const { entries } = renderJourney();
    const dates = [
      "MAR 2026 → NOW",
      "2025 → NOW",
      "MAR 2025 → JUN 2026",
      "2024 → 2026",
      "2023 → 2027",
      "2019 → NOW",
    ];
    expect(entries).toHaveLength(dates.length);
    dates.forEach((when, index) => {
      const entry = within(entries[index]);
      const { title, body, chips } = dict.items[index];
      for (const text of [when, title, body]) expect(entry.getByText(text)).toBeInTheDocument();
      expect(entry.getAllByRole("listitem").map((chip) => chip.textContent)).toEqual(chips);
    });
  });

  it("marks the track of each entry, in color and in text, and the current job", () => {
    const { entries } = renderJourney();
    expect(entries.map((entry) => entry.dataset.track)).toEqual([
      "dev",
      "dev",
      "cre",
      "dev",
      "edu",
      "cre",
    ]);
    entries.forEach((entry, index) => {
      const track = dict.legend[dict.items[index].track];
      expect(within(entry).getByText(track)).toBeInTheDocument();
    });
    expect(entries.map((entry) => entry.dataset.current)).toEqual([
      "true",
      ...Array(5).fill(undefined),
    ]);
  });

  it("explains the three tracks in the legend", () => {
    renderJourney();
    const legend = within(screen.getAllByRole("list")[0]).getAllByRole("listitem");
    expect(legend.map((item) => item.textContent)).toEqual([
      "Engineering",
      "Creative & marketing",
      "Education",
    ]);
    expect(legend.map((item) => item.dataset.track)).toEqual(["dev", "cre", "edu"]);
  });
});
