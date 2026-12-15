import { Hero } from "@/components/Hero/Hero";
import { PillNav } from "@/components/PillNav/PillNav";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { Work } from "@/components/Work/Work";
import { getDictionary } from "@/content";
import { availableLocales, type Locale } from "@/i18n/config";

// placeholders until each section gets its own component
const STUB_SECTIONS = ["skills", "about", "journey", "contact"] as const;

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} />
      <PillNav locale={locale} labels={dict.nav} page="home" locales={availableLocales()} />
      <main>
        <Hero hero={dict.hero} />
        <Work dict={dict.work} />
        {STUB_SECTIONS.map((id) => (
          <section key={id} id={id} style={{ minHeight: "100vh" }}>
            <h2>{dict.nav[id]}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
