import Link from "next/link";

// Temporary inline copy; Task 3 switches this to the dictionary.
export const NOT_FOUND_TITLE = "This page doesn't exist.";
export const NOT_FOUND_LINK = "Back home";

export function NotFoundContent() {
  return (
    <main lang="en">
      <h1>{NOT_FOUND_TITLE}</h1>
      <p>
        <Link href="/">{NOT_FOUND_LINK}</Link>
      </p>
    </main>
  );
}
