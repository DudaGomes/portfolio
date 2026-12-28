import type { Dictionary } from "./types";

const creativeBody =
  "Filming, editing and content for brands since 2019. This page is being put together. Meanwhile, email me and I'll send my reel.";

export const en: Dictionary = {
  meta: {
    title: "Duda Gomes | Software Engineer",
    description:
      "Sites, apps and AI agents that sell. Software engineer with a product and marketing mindset, based in Brazil, working remotely.",
    creativeTitle: "Videos & content | Duda Gomes",
    creativeDescription: creativeBody,
  },
  nav: {
    home: "Home",
    work: "Work",
    skills: "Skills",
    about: "About",
    journey: "Journey",
    contact: "Contact",
    language: "Language",
    sections: "Sections",
  },
  hero: {
    eyebrow: "SOFTWARE ENGINEER · BRAZIL",
    lead: "I build",
    words: ["products", "websites", "apps", "AI agents", "stores"],
    tail: "that sell.",
    ariaLabel: "I build products, websites, apps, AI agents and stores that sell.",
    note: "↳ and the videos that sell them!",
    sub: "Sites, apps and AI agents for businesses. Python, Django and Next.js, with a product and marketing mindset.",
    ctaWork: "See the work ↓",
    ctaContact: "Say hi →",
    strip: [
      "3 CLIENT SITES LIVE",
      "30+ ACTIVE CLIENTS AT FLOWIA",
      "WORKING WITH CLIENTS SINCE 2019",
    ],
    videoAlt: "Animated illustration of me at my desk, writing, reading and coding.",
  },
  work: {
    heading: "Selected work",
    flowia: {
      label: "AI ENGINEER AT FLOWIA · MAR 2026 → NOW",
      title: "I build AI agents for businesses buried in messages.",
      body: "FlowIA is a platform that brings AI agents and a CRM together, with scheduling, ad management and open integrations. We bring companies solutions that clear the bottlenecks in how they manage sales, clients and messages.",
      steps: [
        { name: "Talk to the client", desc: "How they sell, and where conversations get stuck." },
        { name: "Build the agent", desc: "What it says, what it solves and when it hands off to a person." },
        { name: "Connect it", desc: "CRM, calendar and the tools the business already uses." },
        { name: "Test it", desc: "Simulated conversations before it talks to customers." },
      ],
      stat: { value: "30+", label: "active clients on the platform" },
      visit: "See FlowIA ↗",
      demo: {
        name: "AI agent",
        tag: "EXAMPLE CONVERSATION",
        note: "↳ it's 10:47 pm and the team is asleep",
        customer: "Customer",
        agent: "Agent",
        turns: [
          { from: "customer", text: "Hi! Can I still book a dental cleaning this week?", done: [] },
          {
            from: "agent",
            text: "Hi, Ana! Yes, I have Thursday at 10:00 or Friday at 3:30. Which one works for you?",
            done: ["lead created", "calendar checked"],
          },
          { from: "customer", text: "Thursday!", done: [] },
          {
            from: "agent",
            text: "Done! Thursday at 10:00 is yours. See you then.",
            done: ["visit booked", "team notified"],
          },
        ],
        stages: ["NEW", "TALKING", "BOOKED"],
        card: "Ana · cleaning",
      },
    },
    resultLabel: "the result →",
    visit: "Visit site ↗",
    scrollHint: "↓ the page scrolls as you scroll",
    projects: [
      {
        slug: "lojaviana",
        name: "Loja Viana",
        kind: "Retail catalog + AI sales agent on WhatsApp · 3 physical stores",
        challengeLabel: "CHALLENGE",
        challenge:
          "A 40-year-old shoe and apparel retailer with three stores and no way to sell online.",
        builtLabel: "WHAT I BUILT",
        built:
          "A full product catalog with categories, a shopping bag that sends the order straight to WhatsApp, a product database the team updates on their own, and an AI agent on WhatsApp that answers customers and closes the sale.",
        result:
          "They now also serve customers who find them on Google.",
        tags: ["Supabase", "AI agent", "WhatsApp", "SEO"],
        shotAlt: "Loja Viana website",
      },
      {
        slug: "danielleosorio",
        name: "Danielle Osorio",
        kind: "Law firm website with its own publishing system",
        challengeLabel: "CHALLENGE",
        challenge:
          "A tax and real estate law firm that needed authority online and a way to publish content without calling a developer.",
        builtLabel: "WHAT I BUILT",
        built:
          "An institutional site with practice areas, FAQ and an article section the lawyer manages herself, plus WhatsApp and contact lead capture.",
        result:
          "She now publishes her own posts and articles, gaining visibility with every new piece.",
        tags: ["Next.js", "Vercel", "CMS", "SEO"],
        shotAlt: "Danielle Osorio website",
      },
      {
        slug: "bonamama",
        name: "Bona Mama",
        kind: "Brand site for a food producer · B2B showcase",
        challengeLabel: "CHALLENGE",
        challenge:
          "A peanut, garlic and dried fruit producer since 2005 that needed to look ready for big retail buyers.",
        builtLabel: "WHAT I BUILT",
        built:
          "A brand site with a product catalog by category, the company story, testimonials and direct contact by WhatsApp and form.",
        result:
          "They now pitch to supermarket chains and wholesalers with a site that shows credibility and professionalism.",
        tags: ["Catalog", "WhatsApp", "Branding"],
        shotAlt: "Bona Mama website",
      },
    ],
    soon: [
      {
        label: "IN PROGRESS",
        title: "UniVendas",
        body: "A web and mobile sales app I'm rebuilding from the ground up. It lands here soon.",
      },
    ],
  },
  skills: {
    label: "(01) SKILLS",
    title: ["Engineering, product", "and market sense."],
    intro:
      "Before writing code, I work out what is worth building, who would pay for it and how to reach them.",
    main: {
      heading: "PRODUCT & STRATEGY",
      items: [
        {
          name: "Product architecture",
          desc: "Structuring features, data and flows so the product can grow without being rebuilt.",
        },
        {
          name: "Market-driven development",
          desc: "Starting from the customer and the business model, then choosing the tech.",
        },
        {
          name: "Value proposition",
          desc: "Making it clear what the product solves and why it is worth paying for.",
        },
        {
          name: "Sales & conversion",
          desc: "Funnels, WhatsApp flows and AI agents that move people from visit to purchase.",
        },
        {
          name: "Development strategy",
          desc: "MVP scoping, priorities and roadmap: ship what brings results first.",
        },
      ],
      note: "↳ marketing helps me here every day",
    },
    cards: [
      {
        heading: "ENGINEERING",
        tone: "mint",
        chips: [
          "Python",
          "Django",
          "Next.js",
          "React",
          "Supabase",
          "PostgreSQL",
          "Docker",
          "AI agents",
          "API integrations",
          "CRM",
          "Git",
        ],
        body: "Full-stack web, AI agents in production and integrations between the systems a business already uses.",
      },
      {
        heading: "CREATIVE & MARKETING",
        tone: "mustard",
        chips: [
          "UI / web design",
          "Video production",
          "Editing",
          "Brand content",
          "Social media",
          "Copywriting",
        ],
        body: "Seven years making content that sells, now applied to how products look and launch.",
      },
    ],
  },
  about: {
    label: "(02) ABOUT",
    title: ["Bringing marketing", "and code together."],
    paragraphs: [
      "I'm an AI engineer at FlowIA, a Computer Science student at UFPI and an undergraduate researcher (PIBIC/CNPq). I started behind the camera in 2019, filming and editing for events, construction sites and stores, and later for luxury architecture and furniture brands like Florense, Liliacasa and Uniflex.",
      "When I build a product, I think about how it works, what makes it appealing and how it fits the market to bring value and conversions. Today I work on system integrations and on AI agents that improve how companies handle customer service. I'm always looking to meet people in the field, keep studying and get involved in new projects.",
    ],
    photoAlt: "Presenting my research at SIUFPI 2026",
    photoTag: "↑ presenting my research at SIUFPI 2026",
    location: "TERESINA, BRAZIL · REMOTE WORLDWIDE",
    stats: [
      { value: "3", label: "client sites live" },
      { value: "30+", label: "active clients at FlowIA" },
      { value: "2019", label: "working with clients since" },
    ],
    notes: [
      {
        initials: "LV",
        name: "Loja Viana",
        text: "Catalog + AI agent that closes sales on WhatsApp.",
        status: "live",
        color: "#ff7a59",
      },
      {
        initials: "DO",
        name: "Danielle Osorio",
        text: "A law firm that publishes its own articles.",
        status: "live",
        color: "#8fd3c7",
      },
      {
        initials: "BM",
        name: "Bona Mama",
        text: "Ready to pitch to supermarket chains.",
        status: "live",
        color: "#f2d24a",
      },
      {
        initials: "UV",
        name: "UniVendas",
        text: "Web + mobile app, rebuilding now.",
        status: "soon",
        color: "#3a4672",
        dim: true,
      },
    ],
  },
  journey: {
    label: "(03) JOURNEY",
    title: ["My path through", "tech and marketing."],
    legend: { dev: "Engineering", cre: "Creative & marketing", edu: "Education" },
    items: [
      {
        when: "MAR 2026 → NOW",
        track: "dev",
        current: true,
        title: "AI Engineer · FlowIA",
        body: "I talk to clients, build their AI agents, connect them to the CRM and the tools they already use, and test everything before it goes live.",
        chips: ["AI agents", "Integrations", "CRM", "Python"],
      },
      {
        when: "2025 → NOW",
        track: "dev",
        title: "Freelance Web Developer",
        body: "Websites, catalogs and landing pages for local businesses: Loja Viana, Danielle Osorio, Bona Mama. Design, build, launch.",
        chips: ["Next.js", "Supabase", "Vercel", "UI design"],
      },
      {
        when: "MAR 2025 → JUN 2026",
        track: "cre",
        title: "Marketing & Video · Florense, Liliacasa, Uniflex",
        body: "Strategic video for luxury architecture and furniture brands: filming, editing and content for their marketing.",
        chips: ["Video production", "Editing", "Brand content"],
      },
      {
        when: "2024 → 2026",
        track: "dev",
        title: "Developer · Compex, UFPI Junior Enterprise",
        body: "Built software solutions for client companies and worked on the ideation and marketing behind them, from the product concept to how it reaches customers.",
        chips: ["Client projects", "Product ideation", "Marketing"],
      },
      {
        when: "2023 → 2027",
        track: "edu",
        title: "B.Sc. Computer Science · UFPI",
        body: "Federal University of Piauí, graduating in 2027. Undergraduate researcher (PIBIC/CNPq) on federated learning for drone IoT networks, presented at SIUFPI 2026. Team projects, including UniVendas.",
        chips: ["Python", "Django", "Research", "Software engineering"],
      },
      {
        when: "2019 → NOW",
        track: "cre",
        title: "Freelance Videomaker",
        body: "Filming and editing for events, construction projects, stores and companies. Where I learned to think about what makes people buy.",
        chips: ["Filming", "Editing", "Social content"],
      },
    ],
  },
  contact: {
    title: ["Got a project in mind?", "Let's talk."],
    sub: "Open to freelance projects, remote roles and partnerships. Send me a message and I'll get back to you.",
    send: "Send email",
    copy: "Copy email",
    copied: "Copied ✓",
    copyFailed: "Copy it below",
    socialLabel: "Social",
    creativeLead: "I also make videos and content",
    creativeLink: "→ see my creative work",
  },
  footer: { builtWith: "Built by me with Next.js" },
  creative: {
    label: "CREATIVE",
    title: ["Videos & content.", "Coming soon."],
    body: creativeBody,
    email: "Email me",
    back: "← Back to the dev portfolio",
  },
  notFound: { title: "This page doesn't exist.", back: "Back home" },
};
