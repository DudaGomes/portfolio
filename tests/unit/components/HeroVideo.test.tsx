import { act, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HeroVideo } from "@/components/HeroVideo/HeroVideo";
import { en } from "@/content/en";
import shots from "@/content/shots.json";
import { mockReducedMotion } from "../helpers/reducedMotion";

const CHROME =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";

const alt = en.hero.videoAlt;
const hero = <HeroVideo alt={alt} poster={shots.poster} />;

function mockUserAgent(ua: string) {
  vi.spyOn(window.navigator, "userAgent", "get").mockReturnValue(ua);
}

function mockPlayRejection(name: string) {
  return vi
    .spyOn(HTMLMediaElement.prototype, "play")
    .mockRejectedValue(new DOMException("", name));
}

/** Lets the rejected play() promise reach the component. */
async function flushPromises() {
  await act(async () => {});
}

beforeEach(() => {
  mockUserAgent(CHROME);
});

describe("HeroVideo", () => {
  it("server-renders the poster only", () => {
    const html = renderToString(hero);
    expect(html).toContain(shots.poster.src);
    expect(html).toContain(alt);
    expect(html).not.toContain("<video");
  });

  it("plays the WebM in Chrome", () => {
    const { container } = render(hero);
    expect(container.querySelector("video")?.getAttribute("src")).toMatch(/\/hero\/hero\.webm$/);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("plays the HEVC file on iPhone", () => {
    mockUserAgent(IPHONE);
    const { container } = render(hero);
    expect(container.querySelector("video")?.getAttribute("src")).toMatch(/\/hero\/hero\.mov$/);
  });

  it("shows the poster until the video is playing, and keeps its alt text after", () => {
    const { container } = render(hero);
    const poster = screen.getByRole("img", { name: alt });
    expect(poster).toHaveAttribute("width", String(shots.poster.width));
    expect(poster).toHaveAttribute("height", String(shots.poster.height));
    expect(poster).toHaveStyle({ opacity: "1" });

    const video = container.querySelector("video")!;
    expect(video).toHaveAttribute("aria-hidden", "true");
    fireEvent.playing(video);
    expect(screen.getByRole("img", { name: alt })).toHaveStyle({ opacity: "0" });
  });

  it("keeps the video when play() is aborted and retries when the tab is visible", async () => {
    const play = mockPlayRejection("AbortError");
    const { container } = render(hero);
    await flushPromises();
    expect(container.querySelector("video")).not.toBeNull();
    expect(screen.getByRole("img", { name: alt })).toHaveStyle({ opacity: "1" });
    expect(play).toHaveBeenCalledTimes(1);

    const visibility = vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
    fireEvent(document, new Event("visibilitychange"));
    expect(play).toHaveBeenCalledTimes(1);

    play.mockResolvedValue(undefined);
    visibility.mockReturnValue("visible");
    fireEvent(document, new Event("visibilitychange"));
    expect(play).toHaveBeenCalledTimes(2);
  });

  it("falls back to poster when play() rejects", async () => {
    mockPlayRejection("NotAllowedError");
    const { container } = render(hero);
    await flushPromises();
    expect(await screen.findByRole("img", { name: alt })).toHaveStyle({ opacity: "1" });
    expect(container.querySelector("video")).toBeNull();
  });

  it("falls back to poster when the video breaks after it started", () => {
    const { container } = render(hero);
    const video = container.querySelector("video")!;
    fireEvent.playing(video);
    fireEvent.error(video);
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByRole("img", { name: alt })).toHaveStyle({ opacity: "1" });
  });

  it("shows only the poster under reduced motion", () => {
    mockReducedMotion(true);
    const { container } = render(hero);
    expect(screen.getByRole("img", { name: alt })).toBeInTheDocument();
    expect(container.querySelector("video")).toBeNull();
  });

  it("shows the poster again when reduced motion changes mid-visit", () => {
    const setReducedMotion = mockReducedMotion(false);
    const { container } = render(hero);
    fireEvent.playing(container.querySelector("video")!);
    expect(screen.getByRole("img", { name: alt })).toHaveStyle({ opacity: "0" });

    setReducedMotion(true);
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByRole("img", { name: alt })).toHaveStyle({ opacity: "1" });

    // A new video starts from scratch: the poster stays until it plays.
    setReducedMotion(false);
    expect(container.querySelector("video")).not.toBeNull();
    expect(screen.getByRole("img", { name: alt })).toHaveStyle({ opacity: "1" });
  });

  it("never shows native controls", () => {
    const { container } = render(hero);
    expect(container.querySelector("video")).not.toHaveAttribute("controls");
  });
});
