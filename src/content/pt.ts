import type { Dictionary } from "./types";

const creativeBody =
  "Filmagem, edição e conteúdo para marcas desde 2019. Esta página ainda está sendo montada. Enquanto isso, me manda um e-mail que eu envio meu reel.";

export const pt: Dictionary = {
  meta: {
    title: "Duda Gomes | Engenheira de Software",
    description:
      "Sites, apps e agentes de IA que vendem. Engenheira de software com visão de produto e marketing. Moro no Brasil e trabalho remoto.",
    creativeTitle: "Vídeos e conteúdo | Duda Gomes",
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
    eyebrow: "ENGENHEIRA DE SOFTWARE · BRASIL",
    lead: "Eu construo",
    words: ["produtos", "sites", "apps", "agentes de IA", "lojas"],
    tail: "que vendem.",
    ariaLabel: "Eu construo produtos, sites, apps, agentes de IA e lojas que vendem.",
    note: "↳ e os vídeos que vendem tudo isso!",
    sub: "Sites, apps e agentes de IA para empresas. Python, Django e Next.js, com visão de produto e marketing.",
    ctaWork: "Ver os projetos ↓",
    ctaContact: "Manda um oi →",
    strip: [
      "3 SITES DE CLIENTES NO AR",
      "+30 CLIENTES ATIVOS NA FLOWIA",
      "ATENDENDO CLIENTES DESDE 2019",
    ],
    videoAlt: "Ilustração animada em que estou na minha mesa, escrevendo, lendo e programando.",
  },
  work: {
    heading: "Projetos selecionados",
    flowia: {
      label: "ENGENHEIRA DE IA NA FLOWIA · MAR 2026 → HOJE",
      title: "Crio agentes de IA para empresas que não dão conta das mensagens.",
      body: "A FlowIA é uma plataforma que une agentes de IA e CRM, com agendamento, gestão de anúncios e integrações abertas. Levamos às empresas soluções que tiram o gargalo do comercial, do atendimento aos clientes e das mensagens.",
      steps: [
        { name: "Converso com o cliente", desc: "Como a empresa vende e onde o atendimento trava." },
        { name: "Crio o agente", desc: "O que ele fala, o que ele resolve e quando chama uma pessoa." },
        { name: "Conecto tudo", desc: "CRM, agenda e as ferramentas que a empresa já usa." },
        { name: "Testo", desc: "Conversas simuladas antes de ele falar com clientes." },
      ],
      stat: { value: "+30", label: "clientes ativos na plataforma" },
      visit: "Conhecer a FlowIA ↗",
      demo: {
        name: "Agente de IA",
        tag: "CONVERSA DE EXEMPLO",
        note: "↳ são 22h47 e a equipe está dormindo",
        customer: "Cliente",
        agent: "Agente",
        turns: [
          { from: "customer", text: "Oi! Ainda dá para marcar uma limpeza dental esta semana?", done: [] },
          {
            from: "agent",
            text: "Oi, Ana! Dá sim. Tenho quinta às 10h ou sexta às 15h30. Qual fica melhor para você?",
            done: ["lead criado", "agenda consultada"],
          },
          { from: "customer", text: "Quinta!", done: [] },
          {
            from: "agent",
            text: "Pronto! Quinta às 10h está reservada para você. Até lá!",
            done: ["consulta marcada", "equipe avisada"],
          },
        ],
        stages: ["NOVO", "EM CONVERSA", "AGENDADO"],
        card: "Ana · limpeza",
      },
    },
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
          "Hoje a loja também atende clientes que chegam pelo Google.",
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
          "Um site institucional com áreas de atuação, perguntas frequentes e uma seção de artigos que a própria advogada administra, além de captação de leads pelo WhatsApp e pelo formulário de contato.",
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
      },
    ],
  },
  skills: {
    label: "(01) SKILLS",
    title: ["Técnica, produto", "e visão de mercado."],
    intro:
      "Antes de escrever código, procuro entender o que vale a pena construir, quem pagaria por isso e como chegar até essa pessoa.",
    main: {
      heading: "PRODUTO E ESTRATÉGIA",
      items: [
        {
          name: "Arquitetura de produto",
          desc: "Estruturar funcionalidades, dados e fluxos para o produto crescer sem precisar ser refeito.",
        },
        {
          name: "Desenvolvimento guiado pelo mercado",
          desc: "Começar pelo cliente e pelo modelo de negócio e, a partir deles, escolher a tecnologia.",
        },
        {
          name: "Proposta de valor",
          desc: "Deixar claro o que o produto resolve e por que vale pagar por ele.",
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
      note: "↳ aqui o marketing me ajuda todo dia",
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
          "Docker",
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
    label: "(02) SOBRE",
    title: ["Unindo o marketing", "com o código."],
    paragraphs: [
      "Sou engenheira de IA na FlowIA, estudante de Ciência da Computação na UFPI e pesquisadora de iniciação científica (PIBIC/CNPq). Comecei atrás da câmera em 2019, filmando e editando para eventos, obras e lojas e, mais tarde, para marcas de luxo de arquitetura e móveis como Florense, Liliacasa e Uniflex.",
      "Quando construo um produto, penso em como ele funciona, no que o torna atrativo e em como ele entra no mercado para gerar valor e conversão. Hoje trabalho com integrações de sistemas e com agentes de IA que melhoram o fluxo de atendimento das empresas. Estou sempre em busca de networking, estudo e novos projetos para me envolver.",
    ],
    photoAlt: "Apresentando minha pesquisa no SIUFPI 2026",
    photoTag: "↑ apresentando minha pesquisa no SIUFPI 2026",
    location: "TERESINA, BRASIL · REMOTO PARA O MUNDO TODO",
    stats: [
      { value: "3", label: "sites de clientes no ar" },
      { value: "+30", label: "clientes ativos na FlowIA" },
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
    label: "(03) TRAJETÓRIA",
    title: ["Minha trajetória", "em tecnologia e marketing."],
    legend: { dev: "Engenharia", cre: "Criativo e marketing", edu: "Formação" },
    items: [
      {
        when: "MAR 2026 → HOJE",
        track: "dev",
        current: true,
        title: "Engenheira de IA · FlowIA",
        body: "Converso com os clientes, crio os agentes de IA, conecto ao CRM e às ferramentas que eles já usam e testo tudo antes de ir ao ar.",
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
    title: ["Tem um projeto em mente?", "Vamos conversar."],
    sub: "Aberta a projetos freelance, vagas remotas e parcerias. Me manda uma mensagem que eu te respondo.",
    send: "Enviar e-mail",
    copy: "Copiar e-mail",
    copied: "Copiado ✓",
    copyFailed: "Copie abaixo",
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
