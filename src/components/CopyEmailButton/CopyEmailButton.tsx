"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CopyEmailButton.module.css";

const MESSAGE_MS = 2000;

function selectText(id: string) {
  const element = document.getElementById(id);
  const selection = window.getSelection();
  if (!element || !selection) return;
  const range = document.createRange();
  range.selectNodeContents(element);
  selection.removeAllRanges();
  selection.addRange(range);
}

type Props = { email: string; label: string; copied: string; failed: string; targetId: string };

/** Copies the email. If the browser won't, selects the visible one (`targetId`) to copy by hand. */
export function CopyEmailButton({ email, label, copied, failed, targetId }: Props) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      // also throws where there is no clipboard, such as on insecure pages
      await navigator.clipboard.writeText(email);
      setMessage(copied);
    } catch {
      selectText(targetId);
      setMessage(failed);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), MESSAGE_MS);
  };

  return (
    <button type="button" className={styles.button} onClick={copy}>
      <span aria-live="polite">{message ?? label}</span>
    </button>
  );
}
