import { Hero } from "@/components/Hero/Hero";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { getDictionary } from "@/content";
import type { Locale } from "@/i18n/config";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <Hero hero={dict.hero} />
      </main>
    </>
  );
}
