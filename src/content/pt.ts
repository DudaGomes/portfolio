import type { Dictionary } from "./types";

const creativeBody =
  "Filmagem, edição e conteúdo para marcas desde 2019. Esta página ainda está sendo montada. Enquanto isso, me manda um e-mail que eu envio meu reel.";

export const pt: Dictionary = {
  meta: {
    title: "Duda Gomes — Engenheira de Software",
    description:
      "Sites, apps e agentes de IA que vendem. Engenheira de software com visão de produto e marketing. Moro no Brasil e trabalho remoto.",
    creativeTitle: "Vídeos e conteúdo — Duda Gomes",
    creativeDescription: creativeBody,
  },
  nav: {
    home: "Início",
    work: "Projetos",
    skills: "Skills",
    about: "Sobre",
    journey: "Trajetória",
    contact: "Contato",
    language: "Idioma",
    sections: "Seções",
  },
  hero: {
    eyebrow: "ENGENHEIRA DE SOFTWARE — BRASIL",
    lead: "Eu construo",
    words: ["produtos", "sites", "apps", "agentes de IA", "lojas"],
    tail: "que vendem.",
    ariaLabel: "Eu construo produtos, sites, apps, agentes de IA e lojas que vendem.",
    note: "↳ e os vídeos que vendem tudo isso!",
    sub: "Sites, apps e agentes de IA para negócios de verdade. Python, Django e Next.js, com visão de produto e marketing.",
    ctaWork: "Ver os projetos ↓",
    ctaContact: "Manda um oi →",
    strip: [
      "3 SITES DE CLIENTES NO AR",
      "AGENTES DE IA RODANDO 24/7",
      "ENTREGANDO PARA CLIENTES DESDE 2019",
    ],
    videoAlt: "Ilustração animada em que estou na minha mesa, escrevendo, lendo e programando.",
  },
  work: {
    label: "(01) — PROJETOS SELECIONADOS",
    title: ["Clientes reais.", "Projetos no ar."],
    note: "↳ role a página e os sites rolam junto",
    intro:
      "Cada projeto aqui está no ar e dando retorno para um negócio de verdade. Não é só a aparência: é o que mudou para o cliente depois do lançamento.",
    resultLabel: "o resultado →",
    visit: "Visitar site ↗",
    scrollHint: "↓ a página rola junto com você",
    projects: [
      {
        slug: "lojaviana",
        name: "Loja Viana",
        kind: "Catálogo de varejo + agente de vendas com IA no WhatsApp · 3 lojas físicas",
        challengeLabel: "DESAFIO",
        challenge:
          "Uma varejista de calçados e roupas com 40 anos de história, três lojas e nenhum jeito de vender online.",
        builtLabel: "O QUE EU FIZ",
        built:
          "Um catálogo completo de produtos, organizado por categorias, uma sacola que manda o pedido direto para o WhatsApp, um banco de produtos que a própria equipe atualiza e um agente de IA no WhatsApp que atende os clientes e fecha a venda.",
        result:
          "Hoje a loja atende clientes que chegam pelo Google, não só quem passa na porta.",
        tags: ["Supabase", "Agente de IA", "WhatsApp", "SEO"],
        shotAlt: "Site da Loja Viana",
      },
      {
        slug: "danielleosorio",
        name: "Danielle Osorio",
        kind: "Site de escritório de advocacia com sistema próprio de publicação",
        challengeLabel: "DESAFIO",
        challenge:
          "Um escritório de direito tributário e imobiliário que precisava de autoridade na internet e de um jeito de publicar conteúdo sem chamar um desenvolvedor.",
        builtLabel: "O QUE EU FIZ",
        built:
          "Um site institucional com áreas de atuação, perguntas frequentes e uma seção de artigos que a própria advogada administra, além de captação de leads pelo WhatsApp e pelos canais de contato.",
        result:
          "Agora ela mesma publica seus posts e artigos e ganha visibilidade a cada novo conteúdo.",
        tags: ["Next.js", "Vercel", "CMS", "SEO"],
        shotAlt: "Site da Danielle Osorio",
      },
      {
        slug: "bonamama",
        name: "Bona Mama",
        kind: "Site de marca para uma produtora de alimentos · vitrine B2B",
        challengeLabel: "DESAFIO",
        challenge:
          "Uma produtora de amendoim, alho e frutas secas, no mercado desde 2005, que precisava se mostrar pronta para os grandes compradores do varejo.",
        builtLabel: "O QUE EU FIZ",
        built:
          "Um site de marca com catálogo de produtos por categoria, a história da empresa, depoimentos e contato direto por WhatsApp e formulário.",
        result:
          "Agora eles se apresentam a redes de supermercado e atacarejos com um site que passa credibilidade e profissionalismo.",
        tags: ["Catálogo", "WhatsApp", "Branding"],
        shotAlt: "Site da Bona Mama",
      },
    ],
    soon: [
      {
        label: "EM ANDAMENTO",
        title: "UniVendas",
        body: "Um app de vendas para web e celular que estou refazendo do zero. Em breve ele aparece aqui.",
        tone: "coral",
      },
      {
        label: "NO TRABALHO",
        title: "Agentes de IA na FlowIA",
        body: "Agentes de vendas com IA que atendem clientes 24/7, qualificam leads e passam a conversa para a equipe, conectados ao CRM e às ferramentas que cada negócio já usa.",
        tone: "mint",
      },
    ],
  },
  skills: {
    label: "(02) — SKILLS",
    title: ["Além do código.", "Eu construo o que o mercado compra."],
    intro:
      "Escrever código é metade do trabalho. A outra metade é saber o que construir, por que alguém pagaria por isso e como chegar até essa pessoa.",
    main: {
      heading: "PRODUTO E ESTRATÉGIA",
      items: [
        {
          name: "Arquitetura de produto",
          desc: "Estruturar funcionalidades, dados e fluxos para o produto crescer sem precisar ser refeito.",
        },
        {
          name: "Desenvolvimento guiado pelo mercado",
          desc: "Começar pelo cliente e pelo modelo de negócio, não pela tecnologia.",
        },
        {
          name: "Proposta de valor",
          desc: "Transformar o que o produto faz no motivo para alguém pagar por ele.",
        },
        {
          name: "Vendas e conversão",
          desc: "Funis, fluxos de WhatsApp e agentes de IA que levam a pessoa da visita à compra.",
        },
        {
          name: "Estratégia de desenvolvimento",
          desc: "Escopo de MVP, prioridades e roadmap: primeiro vai ao ar o que traz resultado.",
        },
      ],
      note: "↳ a parte que a maioria dos devs pula",
    },
    cards: [
      {
        heading: "ENGENHARIA",
        tone: "mint",
        chips: [
          "Python",
          "Django",
          "Next.js",
          "React",
          "Supabase",
          "PostgreSQL",
          "Vercel",
          "Agentes de IA",
          "Integrações de API",
          "CRM",
          "Git",
        ],
        body: "Web full-stack, agentes de IA em produção e integrações entre os sistemas que o negócio já usa.",
      },
      {
        heading: "CRIATIVO E MARKETING",
        tone: "mustard",
        chips: [
          "UI / web design",
          "Produção de vídeo",
          "Edição",
          "Conteúdo de marca",
          "Redes sociais",
          "Copywriting",
        ],
        body: "Sete anos fazendo conteúdo que vende, agora aplicados ao visual e ao lançamento de produtos.",
      },
    ],
  },
  about: {
    label: "(03) — SOBRE",
    title: ["Eu vim do marketing.", "Agora eu escrevo o código."],
    paragraphs: [
      "Sou engenheira de software, estudante de Ciência da Computação na UFPI e pesquisadora de iniciação científica (PIBIC/CNPq). Antes de programar para clientes, passei anos atrás da câmera, filmando e editando para eventos, obras, lojas e marcas de arquitetura de luxo como Florense, Liliacasa e Uniflex.",
      "Por isso eu construo diferente. Não paro no \"funciona\". Pergunto se atrai clientes, se vende, se quem me contratou consegue tocar sem mim. Hoje desenvolvo agentes de IA e integrações entre sistemas na FlowIA e coloco no ar sites e apps para pequenos negócios.",
    ],
    photoAlt: "Apresentando minha pesquisa no SIUFPI 2026",
    photoTag: "↑ apresentando minha pesquisa no SIUFPI 2026",
    location: "TERESINA, BRASIL · REMOTO PARA O MUNDO TODO",
    stats: [
      { value: "3", label: "sites de clientes no ar" },
      { value: "24/7", label: "agentes de IA em produção" },
      { value: "2019", label: "atendendo clientes desde então" },
    ],
    notes: [
      {
        initials: "LV",
        name: "Loja Viana",
        text: "Catálogo + agente de IA que fecha vendas no WhatsApp.",
        status: "no ar",
        color: "#ff7a59",
      },
      {
        initials: "DO",
        name: "Danielle Osorio",
        text: "Um escritório de advocacia que publica os próprios artigos.",
        status: "no ar",
        color: "#8fd3c7",
      },
      {
        initials: "BM",
        name: "Bona Mama",
        text: "Pronta para se apresentar a redes de supermercado.",
        status: "no ar",
        color: "#f2d24a",
      },
      {
        initials: "UV",
        name: "UniVendas",
        text: "App web e mobile, sendo refeito agora.",
        status: "em breve",
        color: "#3a4672",
        dim: true,
      },
    ],
  },
  journey: {
    label: "(04) — TRAJETÓRIA",
    title: ["Duas carreiras,", "um só jeito de trabalhar."],
    legend: { dev: "Engenharia", cre: "Criativo e marketing", edu: "Formação" },
    items: [
      {
        when: "MAR 2026 → HOJE",
        track: "dev",
        current: true,
        title: "Engenheira de Software · FlowIA",
        body: "Agentes de vendas com IA que atendem clientes 24/7, configuração de CRM e integrações entre sistemas para empresas clientes.",
        chips: ["Agentes de IA", "Integrações", "CRM", "Python"],
      },
      {
        when: "2025 → HOJE",
        track: "dev",
        title: "Desenvolvedora Web Freelancer",
        body: "Sites, catálogos e landing pages para negócios locais: Loja Viana, Danielle Osorio, Bona Mama. Design, desenvolvimento e lançamento.",
        chips: ["Next.js", "Supabase", "Vercel", "UI design"],
      },
      {
        when: "MAR 2025 → JUN 2026",
        track: "cre",
        title: "Marketing e Vídeo · Florense, Liliacasa, Uniflex",
        body: "Vídeo estratégico para marcas de luxo de arquitetura e móveis: filmagem, edição e conteúdo para o marketing delas.",
        chips: ["Produção de vídeo", "Edição", "Conteúdo de marca"],
      },
      {
        when: "2024 → 2026",
        track: "dev",
        title: "Desenvolvedora · Compex, Empresa Júnior da UFPI",
        body: "Desenvolvi soluções de software para empresas clientes e trabalhei na ideação e no marketing por trás delas, do conceito do produto até a chegada ao cliente.",
        chips: ["Projetos para clientes", "Ideação de produto", "Marketing"],
      },
      {
        when: "2023 → 2027",
        track: "edu",
        title: "Bacharelado em Ciência da Computação · UFPI",
        body: "Universidade Federal do Piauí, com formatura em 2027. Pesquisadora de iniciação científica (PIBIC/CNPq) em aprendizado federado para redes IoT de drones, com apresentação no SIUFPI 2026. Projetos em equipe, incluindo o UniVendas.",
        chips: ["Python", "Django", "Pesquisa", "Engenharia de software"],
      },
      {
        when: "2019 → HOJE",
        track: "cre",
        title: "Videomaker Freelancer",
        body: "Filmagem e edição para eventos, obras, lojas e empresas. Foi onde aprendi a pensar no que faz as pessoas comprarem.",
        chips: ["Filmagem", "Edição", "Conteúdo para redes"],
      },
    ],
  },
  contact: {
    title: ["Tem um projeto em mente?", "Vamos fazer acontecer."],
    sub: "Aberta a projetos freelance, vagas remotas e parcerias. Me manda uma mensagem que eu te respondo.",
    send: "Enviar e-mail",
    copy: "Copiar e-mail",
    copied: "Copiado ✓",
    copyFailed: "Selecionado. Pressione ⌘C / Ctrl+C",
    socialLabel: "Redes sociais",
    creativeLead: "Também faço vídeos e conteúdo",
    creativeLink: "→ veja meu trabalho criativo",
  },
  footer: { builtWith: "Feito por mim com Next.js" },
  creative: {
    label: "CRIATIVO",
    title: ["Vídeos e conteúdo.", "Em breve."],
    body: creativeBody,
    email: "Me manda um e-mail",
    back: "← Voltar para o portfólio de dev",
  },
  notFound: { title: "Esta página não existe.", back: "Voltar ao início" },
};
