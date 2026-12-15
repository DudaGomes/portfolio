import { About } from "@/components/About/About";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { Journey } from "@/components/Journey/Journey";
import { PillNav } from "@/components/PillNav/PillNav";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { Skills } from "@/components/Skills/Skills";
import { Work } from "@/components/Work/Work";
import { getDictionary } from "@/content";
import { availableLocales, type Locale } from "@/i18n/config";

export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <>
      <SiteHeader locale={locale} />
      <PillNav locale={locale} labels={dict.nav} page="home" locales={availableLocales()} />
      <main>
        <Hero hero={dict.hero} />
        <Work dict={dict.work} />
        <Skills dict={dict.skills} />
        <About dict={dict.about} />
        <Journey dict={dict.journey} />
        <Contact dict={dict.contact} locale={locale} />
      </main>
      <Footer dict={dict.footer} />
    </>
  );
}
