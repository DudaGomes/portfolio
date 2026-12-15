import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CopyEmailButton } from "@/components/CopyEmailButton/CopyEmailButton";
import { en } from "@/content/en";

const email = "eduardafariasgo@gmail.com";
const { copy, copied, copyFailed } = en.contact;

function installClipboard(clipboard: { writeText: (text: string) => Promise<void> } | undefined) {
  Object.defineProperty(navigator, "clipboard", { value: clipboard, configurable: true });
}

function renderButton() {
  render(
    <>
      <CopyEmailButton
        email={email}
        label={copy}
        copied={copied}
        failed={copyFailed}
        targetId="contact-email"
      />
      <div id="contact-email">{email}</div>
    </>,
  );
  return screen.getByRole("button");
}

async function click(button: HTMLElement) {
  await act(async () => {
    fireEvent.click(button);
  });
}

function wait(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  window.getSelection()?.removeAllRanges();
});

afterEach(() => {
  vi.useRealTimers();
  Reflect.deleteProperty(navigator, "clipboard");
});

describe("CopyEmailButton", () => {
  it("copies the email, says so, and goes back to its label", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    installClipboard({ writeText });
    const button = renderButton();
    expect(button).toHaveTextContent("Copy email");

    await click(button);
    expect(writeText).toHaveBeenCalledWith(email);
    expect(button).toHaveTextContent("Copied ✓");
    expect(window.getSelection()?.toString()).toBe("");

    wait(1999);
    expect(button).toHaveTextContent("Copied ✓");
    wait(1);
    expect(button).toHaveTextContent("Copy email");
  });

  it.each([
    {
      reason: "the browser refuses",
      clipboard: () => ({ writeText: vi.fn().mockRejectedValue(new Error("denied")) }),
    },
    { reason: "there is no clipboard", clipboard: () => undefined },
  ])("selects the visible email when $reason", async ({ clipboard }) => {
    installClipboard(clipboard());
    const button = renderButton();

    await click(button);
    expect(button).toHaveTextContent(copyFailed);
    expect(window.getSelection()?.toString()).toBe(email);

    wait(2000);
    expect(button).toHaveTextContent("Copy email");
  });

  it("keeps the confirmation for the full time after a second click", async () => {
    installClipboard({ writeText: vi.fn().mockResolvedValue(undefined) });
    const button = renderButton();
    await click(button);
    wait(1500);
    await click(button);
    wait(1500);
    expect(button).toHaveTextContent("Copied ✓");
    wait(500);
    expect(button).toHaveTextContent("Copy email");
  });

  it("announces label changes", () => {
    renderButton();
    expect(screen.getByText(copy)).toHaveAttribute("aria-live", "polite");
  });
});
