import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { en } from "@/content/en";
import { pt } from "@/content/pt";

const mailto = "mailto:eduardafariasgo@gmail.com";

describe("Contact", () => {
  it("is the contact section, with the email in sight", () => {
    const { container } = render(<Contact dict={en.contact} locale="en" />);
    expect(container.querySelector("section#contact")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Got a project in mind?Let's make it happen.",
    );
    expect(screen.getByText(en.contact.sub)).toBeInTheDocument();
    expect(container.querySelector("#contact-email")).toHaveTextContent(
      /^eduardafariasgo@gmail\.com$/,
    );
    expect(screen.getByRole("button", { name: "Copy email" })).toBeInTheDocument();
  });

  it("offers to send an email", () => {
    render(<Contact dict={en.contact} locale="en" />);
    // the exact name also proves that the arrow is hidden from screen readers
    expect(screen.getByRole("link", { name: "Send email" })).toHaveAttribute("href", mailto);
  });

  it("links to the three social profiles", () => {
    const dict = en.contact;
    render(<Contact dict={dict} locale="en" />);
    const links = within(screen.getByRole("list", { name: dict.socialLabel })).getAllByRole("link");
    expect(
      links.map((link) => [
        link.getAttribute("aria-label"),
        link.getAttribute("href"),
        link.getAttribute("target"),
        link.getAttribute("rel"),
      ]),
    ).toEqual([
      ["GitHub", "https://github.com/DudaGomes", "_blank", "noopener noreferrer"],
      [
        "LinkedIn",
        "https://www.linkedin.com/in/mariaeduardafg/",
        "_blank",
        "noopener noreferrer",
      ],
      ["Email", mailto, null, null],
    ]);
  });

  it.each([
    { locale: "en", dict: en.contact, href: "/creative" },
    { locale: "pt", dict: pt.contact, href: "/pt/creative" },
  ] as const)("links to the $locale creative page", ({ locale, dict, href }) => {
    render(<Contact dict={dict} locale={locale} />);
    const link = screen.getByRole("link", { name: `${dict.creativeLead} ${dict.creativeLink}` });
    expect(link).toHaveAttribute("href", href);
  });
});

describe("Footer", () => {
  it("has the copyright line and how the site was built", () => {
    render(<Footer dict={en.footer} />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent("© 2026 Duda Gomes");
    expect(footer).toHaveTextContent("Built by me with Next.js");
  });
});
