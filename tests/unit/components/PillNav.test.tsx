import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PillNav } from "@/components/PillNav/PillNav";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { homeHref, SECTION_IDS, type Locale } from "@/i18n/config";
import { activeSection } from "@/lib/scroll";

vi.mock("@/lib/scroll", () => ({ activeSection: vi.fn() }));

const labels = en.nav;

function renderNav(props: Partial<Parameters<typeof PillNav>[0]> = {}) {
  return render(
    <>
      <PillNav locale="en" labels={labels} page="home" locales={["en", "pt"]} {...props} />
      {SECTION_IDS.map((id) => (
        <section key={id} id={id} />
      ))}
    </>,
  );
}

function sectionLinks(name = labels.sections) {
  return within(screen.getByRole("navigation", { name })).getAllByRole("link");
}

function sectionLink(name: string) {
  return within(screen.getByRole("navigation", { name: labels.sections })).getByRole("link", {
    name,
  });
}

function scrollTo(id: (typeof SECTION_IDS)[number]) {
  vi.mocked(activeSection).mockReturnValue(id);
  fireEvent.scroll(window);
}

/** Lets the scroll spy, which works in animation frames, catch up. */
async function nextFrame() {
  await act(async () => {
    await new Promise(requestAnimationFrame);
  });
}

/** jsdom has no layout: give every section link a position and a width. */
function mockLinkLayout(layout: { left: number; width: number }) {
  vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockImplementation(() => layout.left);
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(() => layout.width);
}

beforeEach(() => {
  vi.mocked(activeSection).mockReturnValue("home");
});

describe("PillNav sections", () => {
  it("links to every section on the home page", () => {
    renderNav();
    const links = sectionLinks();
    expect(links.map((a) => a.getAttribute("href"))).toEqual(SECTION_IDS.map((id) => `#${id}`));
    expect(links.map((a) => a.textContent)).toEqual(SECTION_IDS.map((id) => labels[id]));
  });

  it("marks only the section being viewed", async () => {
    renderNav();
    expect(sectionLink(labels.home)).toHaveAttribute("aria-current", "location");

    scrollTo("journey");
    await waitFor(() =>
      expect(sectionLink(labels.journey)).toHaveAttribute("aria-current", "location"),
    );
    expect(sectionLinks().filter((a) => a.hasAttribute("aria-current"))).toHaveLength(1);
  });

  it("marks Home in the server-rendered HTML, without a thumb to place", () => {
    const html = renderToString(
      <PillNav locale="en" labels={labels} page="home" locales={["en"]} />,
    );
    expect(html).toMatch(/aria-current="location"[^>]*>Home</);
    expect(html).not.toContain("data-thumb");
  });

  it.each<[Locale, typeof labels]>([
    ["en", en.nav],
    ["pt", pt.nav],
  ])("links back to the %s home sections from the creative page", async (locale, navLabels) => {
    const { container } = renderNav({ page: "creative", locale, labels: navLabels });
    await nextFrame();
    const links = sectionLinks(navLabels.sections);
    expect(links.map((a) => a.getAttribute("href"))).toEqual(
      SECTION_IDS.map((id) => homeHref(locale, id)),
    );
    expect(container.querySelector('[aria-current="location"]')).toBeNull();
    expect(container.querySelector("[data-thumb]")).toBeNull();
  });

  it("does not run the scroll spy on the creative page", async () => {
    renderNav({ page: "creative" });
    scrollTo("journey");
    await nextFrame();
    expect(activeSection).not.toHaveBeenCalled();
  });
});

describe("PillNav thumb", () => {
  it("takes the position and width of the active link, and follows it on resize", async () => {
    const layout = { left: 5, width: 70 };
    mockLinkLayout(layout);
    const { container } = renderNav();
    const thumb = () => container.querySelector<HTMLElement>("[data-thumb]");
    await waitFor(() =>
      expect(thumb()).toHaveStyle({ width: "70px", transform: "translateX(5px)" }),
    );

    Object.assign(layout, { left: 40, width: 55 });
    fireEvent(window, new Event("resize"));
    expect(thumb()).toHaveStyle({ width: "55px", transform: "translateX(40px)" });
  });

  it("shrinks in place when the active link is hidden", async () => {
    const layout = { left: 40, width: 55 };
    mockLinkLayout(layout);
    const { container } = renderNav();
    await nextFrame();

    Object.assign(layout, { left: 0, width: 0 });
    scrollTo("about");
    await nextFrame();
    expect(container.querySelector("[data-thumb]")).toHaveStyle({
      width: "0px",
      transform: "translateX(40px)",
    });
  });
});

describe("PillNav language switch", () => {
  it("is not rendered while only one language is published", () => {
    renderNav({ locales: ["en"] });
    expect(screen.queryByRole("navigation", { name: labels.language })).toBeNull();
    expect(screen.queryByRole("link", { name: "EN" })).toBeNull();
    expect(screen.queryByRole("link", { name: "PT" })).toBeNull();
  });

  it("marks the current language", () => {
    renderNav();
    const languages = screen.getByRole("navigation", { name: labels.language });
    expect(within(languages).getByRole("link", { name: "EN" })).toHaveAttribute("aria-current", "true");
    expect(within(languages).getByRole("link", { name: "PT" })).not.toHaveAttribute("aria-current");
  });

  it("keeps the section being viewed when switching", async () => {
    renderNav();
    const ptLink = screen.getByRole("link", { name: "PT" });
    expect(ptLink).toHaveAttribute("href", "/pt");

    scrollTo("journey");
    await waitFor(() => expect(ptLink).toHaveAttribute("href", "/pt#journey"));
  });

  it("stays on the creative page when switching there", () => {
    renderNav({ page: "creative" });
    expect(screen.getByRole("link", { name: "PT" })).toHaveAttribute("href", "/pt/creative");
    expect(screen.getByRole("link", { name: "EN" })).toHaveAttribute("href", "/creative");
  });
});
