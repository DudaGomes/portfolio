import { act, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Flowia } from "@/components/Flowia/Flowia";
import { PlayOnView } from "@/components/Flowia/PlayOnView";
import { en } from "@/content/en";

const dict = en.work.flowia;

describe("Flowia", () => {
  it("says what I do there and links to the company", () => {
    render(<Flowia dict={dict} />);
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(dict.title);
    for (const { name, desc } of dict.steps) {
      expect(screen.getByText(name)).toBeInTheDocument();
      expect(screen.getByText(desc)).toBeInTheDocument();
    }
    expect(screen.getByText("30+").parentElement).toHaveTextContent("30+ active clients");

    const link = screen.getByRole("link", { name: "See FlowIA ↗" });
    expect(link).toHaveAttribute("href", "https://flowia.ia.br/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("shows a conversation marked as an example, with who says what", () => {
    render(<Flowia dict={dict} />);
    expect(screen.getByText("EXAMPLE CONVERSATION")).toBeInTheDocument();
    for (const { from, text, done } of dict.demo.turns) {
      const turn = screen.getByText(text).closest("li")!;
      expect(turn).toHaveTextContent(`${from === "agent" ? "Agent" : "Customer"}: ${text}`);
      for (const action of done) expect(within(turn).getByText(action)).toBeInTheDocument();
    }
  });
});

describe("PlayOnView", () => {
  afterEach(() => vi.unstubAllGlobals());

  function setup() {
    let notify!: (isIntersecting: boolean) => void;
    const disconnect = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          notify = (isIntersecting) => act(() => callback([{ isIntersecting }]));
        }
        observe() {}
        disconnect = disconnect;
      },
    );
    const { unmount } = render(<PlayOnView className="box">content</PlayOnView>);
    return { box: screen.getByText("content"), notify, disconnect, unmount };
  }

  it("waits off screen, then plays once", () => {
    const { box, notify, disconnect } = setup();
    expect(box).not.toHaveAttribute("data-play");
    notify(false);
    expect(box).toHaveAttribute("data-play", "waiting");
    notify(true);
    expect(box).toHaveAttribute("data-play", "running");
    expect(disconnect).toHaveBeenCalled();
  });

  it("stays finished when it is already on screen", () => {
    const { box, notify, disconnect } = setup();
    notify(true);
    expect(box).not.toHaveAttribute("data-play");
    expect(disconnect).toHaveBeenCalled();
  });

  it("stops watching when it goes away", () => {
    const { disconnect, unmount } = setup();
    unmount();
    expect(disconnect).toHaveBeenCalled();
  });
});
