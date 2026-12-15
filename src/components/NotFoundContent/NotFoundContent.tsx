import Link from "next/link";
import { en } from "@/content/en";

export function NotFoundContent() {
  return (
    <main lang="en">
      <h1>{en.notFound.title}</h1>
      <p>
        <Link href="/">{en.notFound.back}</Link>
      </p>
    </main>
  );
}
