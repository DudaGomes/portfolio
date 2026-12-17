import type { SectionId } from "@/i18n/config";

export type ProjectSlug = "lojaviana" | "danielleosorio" | "bonamama";
export type Track = "dev" | "cre" | "edu";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    creativeTitle: string;
    creativeDescription: string;
  };
  /** Section link labels, plus aria-labels for the language switch and the section links. */
  nav: Record<SectionId, string> & { language: string; sections: string };
  hero: {
    eyebrow: string;
    lead: string;
    words: string[];
    tail: string;
    ariaLabel: string;
    note: string;
    sub: string;
    ctaWork: string;
    ctaContact: string;
    strip: [string, string, string];
    videoAlt: string;
  };
  work: {
    heading: string;
    flowia: {
      label: string;
      title: string;
      body: string;
      steps: { name: string; desc: string }[];
      stat: { value: string; label: string };
      visit: string;
      demo: {
        name: string;
        tag: string;
        note: string;
        customer: string;
        agent: string;
        /** `done` is what the agent did in the CRM while it answered. */
        turns: { from: "customer" | "agent"; text: string; done: string[] }[];
        stages: [string, string, string];
        card: string;
      };
    };
    resultLabel: string;
    visit: string;
    scrollHint: string;
    projects: {
      slug: ProjectSlug;
      name: string;
      kind: string;
      challengeLabel: string;
      challenge: string;
      builtLabel: string;
      built: string;
      result: string;
      tags: string[];
      shotAlt: string;
    }[];
    soon: { label: string; title: string; body: string }[];
  };
  skills: {
    label: string;
    title: [string, string];
    intro: string;
    main: { heading: string; items: { name: string; desc: string }[]; note: string };
    cards: { heading: string; tone: "mint" | "mustard"; chips: string[]; body: string }[];
  };
  about: {
    label: string;
    title: [string, string];
    paragraphs: [string, string];
    photoAlt: string;
    photoTag: string;
    location: string;
    stats: { value: string; label: string }[];
    notes: {
      initials: string;
      name: string;
      text: string;
      status: string;
      color: string;
      dim?: boolean;
    }[];
  };
  journey: {
    label: string;
    title: [string, string];
    legend: Record<Track, string>;
    items: {
      when: string;
      track: Track;
      current?: boolean;
      title: string;
      body: string;
      chips: string[];
    }[];
  };
  contact: {
    title: [string, string];
    sub: string;
    send: string;
    copy: string;
    copied: string;
    copyFailed: string;
    socialLabel: string;
    creativeLead: string;
    creativeLink: string;
  };
  footer: { builtWith: string };
  creative: { label: string; title: [string, string]; body: string; email: string; back: string };
  notFound: { title: string; back: string };
};
