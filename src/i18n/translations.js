// Translation dictionary, keyed by language then section.
// Sections are added incrementally as they're translated.

const translations = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      work: 'Work',
      contact: 'Contact',
      resume: 'CV',
    },
    notFound: {
      title: 'Page Not Found',
      home: 'Go Home',
    },
    hero: {
      overline: 'Hi, my name is',
      name: 'Luís Serpa Pinto',
      tagline: 'Full stack developer building with AI.',
      introBefore: 'Until recently I worked at ',
      introCompany: 'Visma',
      introAfter:
        ', building the HubSpot platform used as a group-wide service by 50+ companies, from the theme and components to serverless functions and HubDB. I’m available immediately for my next role, and building my own projects with AI agents in the meantime.',
      cta: 'See what I’ve built',
    },
    about: {
      heading: 'About Me',
      intro:
        'Hello! I’m Luís, a full stack developer from Porto, Portugal, with 10+ years building for the web: React and JavaScript on the front end; Node.js, PHP/Laravel and SQL on the back end.',
      aiA: 'Today, I build software ',
      aiStrong: 'with AI agents',
      aiB: '. I use ',
      aiLinkClaude: 'Claude Code',
      aiC:
        ' every day, and at Visma I brought agentic AI into the team’s production workflow: custom commands and a module scaffolder that we used to ship features such as a multi-variant mega menu. On my own projects I run an AI software factory: an agent picks up an issue, implements it in its own git worktree, reviews the code, tests the UI and opens a pull request for me to review. I use evals to measure the quality of what the agents produce, and give each project its own agents, skills and rules. I built my ',
      aiLinkHome: 'household management app',
      aiD: ' (React Native, Expo, Firebase) largely this way, and I automate workflows with ',
      aiLinkN8n: 'n8n',
      aiE: '.',
      hermesA: 'At home, an old MacBook runs ',
      hermesLink: 'Hermes',
      hermesB:
        ', my always-on personal assistant agent. It reads my calendar and the emails I forward to it to put together a morning briefing, keeps my reminders in Notion, connects to my ',
      hermesLinkHome: 'household app',
      hermesC: ', and keeps coding on my projects through Claude Code when I’m away from my computer.',
      vismaA: 'Most recently, I was a Lead Frontend Developer at ',
      vismaLink: 'Visma',
      vismaB:
        ' until October 2026, building the shared HubSpot platform behind the websites of 50+ companies across the group: the theme and component library on the front end, and serverless functions and HubDB on the back end, including API-based data enrichment on forms.',
      pastA: 'Before that, I worked at a ',
      pastLinkYouLead: 'Lisbon-based marketing automation agency',
      pastB: ', building a HubSpot theme for one of Portugal’s largest insurance companies; a ',
      pastLinkTC: 'Dutch start-up',
      pastC: ', on a Drupal platform; a ',
      pastLinkGlintt: 'Portuguese health software company',
      pastD:
        ', on PL/SQL and Oracle; and a Porto web agency, building Laravel and Node.js apps backed by MySQL. It all started with a degree in Multimedia Communication Technologies at ',
      pastLinkIsmai: 'ISMAI',
      pastE: '.',
      skillsIntro: 'Here are a few technologies I’ve been working with recently:',
    },
    jobs: {
      heading: 'Where I’ve Worked',
      list: [
        {
          company: 'Visma',
          url: 'http://www.visma.com/',
          title: 'Lead Frontend Developer',
          range: 'April 2023 - October 2026',
          bullets: [
            'Built the custom HubSpot theme and shared component library powering the websites of 50+ companies across the Visma group, all WCAG compliant',
            'Built backend features with HubSpot serverless functions and HubDB, including API-based data enrichment on forms',
            'Introduced agentic AI into the workflow with Claude Code (custom commands, a module scaffolder), shipping features such as a multi-variant mega menu',
            'Owned the project end to end — planning and delivery in Jira, the Azure DevOps release pipeline, QA and support for the internal teams building on the theme',
          ],
        },
        {
          company: 'YouLead',
          url: 'https://www.youlead.pt/',
          title: 'Frontend Developer',
          range: 'July 2022 - March 2023',
          bullets: [
            'Built a custom HubSpot theme for one of Portugal’s leading insurance companies from Figma designs, with a focus on performance, accessibility and SEO',
          ],
        },
        {
          company: 'Freelancer',
          url: 'http://serpapinto.pt/',
          title: 'Web Developer',
          range: '2013 - Present',
          bullets: [
            'Delivered websites and web apps for a range of clients using HTML, CSS, JavaScript, PHP, Node.js, React, Shopify and WordPress',
          ],
        },
        {
          company: 'TechnologyCatalogue.com',
          url: 'https://www.technologycatalogue.com/',
          title: 'Frontend Web Developer',
          range: 'March 2020 - June 2022',
          bullets: [
            'Developed and maintained the platform with Drupal, Sass and Twig templates in a distributed team using GitLab and Jira',
          ],
        },
        {
          company: 'Glintt',
          url: 'https://glintt.com/',
          title: 'Software Developer',
          range: 'May 2017 - August 2018',
          bullets: [
            'Backend and database development for enterprise and healthcare software with PL/SQL on Oracle, plus Oracle Forms',
            'Started in Glintt Software as an intern, then moved to Glintt Healthcare',
          ],
        },
        {
          company: 'Fastluza',
          url: 'https://fastluza.com/',
          title: 'Web Developer',
          range: 'February 2016 - March 2017',
          bullets: [
            'Built multiple Laravel and Node.js applications backed by MySQL, plus WordPress websites, with JavaScript (jQuery) on the front end',
            'Started as an intern, then moved into the Web Developer role',
          ],
        },
      ],
    },
    featured: {
      heading: 'Some Things I’ve Built',
      overline: 'Featured Project',
      sitesLabel: 'Live sites on the theme',
      learnMore: 'Learn More',
      courseLink: 'Course Link',
      githubLink: 'GitHub Link',
      externalLink: 'External Link',
      prevSites: 'Previous sites',
      nextSites: 'Next sites',
      descriptions: {
        'HomeBase App':
          'Household app for my home, built largely with Claude Code. It controls my Govee lights and Xiaomi smart devices, tracks meals and nutrition, suggests recipes based on what’s in the pantry, and builds the shopping list from my favourite recipes, pulled from the Spoonacular API. Shared per household on Firebase, with a built-in AI assistant.',
        'Hermes Personal Assistant':
          'An always-on AI agent running on an old MacBook, with its own Gmail account. It reads my calendar and the emails I forward to it to put together a morning briefing, keeps my reminders in Notion, connects to my household app, and keeps coding on my projects through Claude Code when I’m away.',
        'HubSpot Demo Theme':
          'Demo site of the HubSpot platform I built at Visma, used by 50+ companies across the group: a shared theme and component library on the front end, serverless functions and HubDB on the back end. It showcases every module and its functionality.',
        'Ok TeleSeguros':
          'HubSpot theme for a project I contributed to as developer, delivering tailored solutions to support the company’s digital presence.',
        'TechnologyCatalogue.com':
          'A Drupal (PHP) platform for energy technology suppliers, consultants and users. I developed key features such as voting systems, search filters and worked on a full platform wide revamp, to name a few. I also frequently took lead in both internal and external meetings.',
      },
    },
    projects: {
      heading: 'Other Noteworthy Projects',
      archiveLink: 'view the archive',
      githubLink: 'GitHub Link',
      externalLink: 'External Link',
      showMore: 'Show More',
      showLess: 'Show Less',
      descriptions: {
        Cavalinho:
          'Helped Fastluzas’ senior developers to build an ecommerce shop for a portuguese brand. Worked on a few small features and content management.',
        Comporto:
          'Built some front-end features, assisting the senior devs. Also, worked on content managment.',
        'Dev Connector':
          'Course project from the Udemy MERN course: a developer social network with auth, profiles and posts.',
        'Hermes Personal Assistant':
          'Always-on AI agent running on an old MacBook. It reads my calendar, summarises forwarded email into a morning briefing, keeps reminders in Notion, connects to my household app and codes on my projects through Claude Code.',
        'AI Software Factory':
          'Agent pipeline on Claude Code and Orca with git worktrees: an agent picks an issue, implements it, reviews the code, tests the UI and opens a pull request for human review. Working with evals to measure output quality.',
        'HomeBase App':
          'Household app for my home, built largely with Claude Code. It controls my Govee lights and Xiaomi smart devices, tracks meals and nutrition, suggests recipes based on what’s in the pantry, and builds the shopping list from my favourite recipes, pulled from the Spoonacular API. Shared per household on Firebase, with a built-in AI assistant.',
        Evertis: 'Tasked with updating a couple of functionalities and content for this customer.',
        FastMex:
          'Worked on and helped built this platform. I also worked with content managment and research.',
        Glintt:
          'Part of the development and support team on multiple PL/SQL platforms for Glintts’ healthcare software.',
        'Novo Atalho':
          'Helped in developing some features on this ecommerce website and, I also worked with the content manager.',
        'Ok TeleSeguros':
          'HubSpot theme for a project I contributed to as developer, delivering tailored solutions to support the company’s digital presence.',
        'TechnologyCatalogue.com':
          'Worked on and helped build multiple platforms with Drupal, JavaScript and Sass.',
        Valtorq:
          'Built a website with WordPress, to showcase the customers’ products and services. Worked on every aspect from scratch with the customer.',
        'Visma HubSpot Theme':
          'Demo site of the HubSpot platform I built at Visma, used by 50+ companies across the group, showcasing every module and its functionality.',
      },
    },
    contact: {
      overline: 'What’s Next?',
      title: 'Get In Touch',
      body:
        'I’m available immediately for a new full stack role, so feel free to contact me. Whether you have a job opportunity or just a question, I’ll try my best to get back to you!',
      cta: 'Reach Out',
    },
    archive: {
      title: 'Archive',
      subtitle: 'A big list of things I’ve worked on',
      year: 'Year',
      titleCol: 'Title',
      madeAt: 'Made at',
      builtWith: 'Built with',
      link: 'Link',
      externalLink: 'External Link',
      githubLink: 'GitHub Link',
      appStoreLink: 'Apple App Store Link',
      playStoreLink: 'Google Play Store Link',
    },
  },
  pt: {
    nav: {
      about: 'Sobre',
      experience: 'Experiência',
      work: 'Trabalho',
      contact: 'Contacto',
      resume: 'CV',
    },
    notFound: {
      title: 'Página Não Encontrada',
      home: 'Voltar ao Início',
    },
    hero: {
      overline: 'Olá, o meu nome é',
      name: 'Luís Serpa Pinto',
      tagline: 'Developer full stack a construir com AI.',
      introBefore: 'Até há pouco tempo trabalhei na ',
      introCompany: 'Visma',
      introAfter:
        ', a construir a plataforma HubSpot usada como serviço transversal ao grupo por mais de 50 empresas, do tema e componentes às serverless functions e HubDB. Estou disponível de imediato para o meu próximo desafio e, entretanto, a construir os meus próprios projetos com AI agents.',
      cta: 'Vê o que construí',
    },
    about: {
      heading: 'Sobre Mim',
      intro:
        'Olá! Sou o Luís, developer full stack do Porto, Portugal, com mais de 10 anos a construir para a web: React e JavaScript no front end; Node.js, PHP/Laravel e SQL no back end.',
      aiA: 'Hoje, construo software ',
      aiStrong: 'com AI agents',
      aiB: '. Uso o ',
      aiLinkClaude: 'Claude Code',
      aiC:
        ' todos os dias e, na Visma, introduzi agentic AI no fluxo de trabalho de produção da equipa: comandos personalizados e um gerador de módulos que usámos para entregar funcionalidades como um mega menu com várias variantes. Nos meus próprios projetos tenho uma fábrica de software com AI: um agent pega numa issue, implementa-a na sua própria git worktree, revê o código, testa a UI e abre um pull request para eu rever. Uso evals para medir a qualidade do que os agents produzem e dou a cada projeto os seus próprios agents, skills e regras. Construí assim, em grande parte, a minha ',
      aiLinkHome: 'app de gestão doméstica',
      aiD: ' (React Native, Expo, Firebase), e automatizo fluxos de trabalho com o ',
      aiLinkN8n: 'n8n',
      aiE: '.',
      hermesA: 'Em casa, um MacBook antigo corre o ',
      hermesLink: 'Hermes',
      hermesB:
        ', o meu agent assistente pessoal, sempre ligado. Lê o meu calendário e os emails que lhe reencaminho para preparar um resumo matinal, gere os meus lembretes no Notion, liga-se à minha ',
      hermesLinkHome: 'app doméstica',
      hermesC: ' e continua a programar nos meus projetos através do Claude Code quando estou longe do computador.',
      vismaA: 'Mais recentemente, fui Lead Frontend Developer na ',
      vismaLink: 'Visma',
      vismaB:
        ' até outubro de 2026, a construir a plataforma HubSpot partilhada por trás dos websites de mais de 50 empresas do grupo: o tema e a biblioteca de componentes no front end, e serverless functions e HubDB no back end, incluindo enriquecimento de dados via API em formulários.',
      pastA: 'Antes disso, trabalhei numa ',
      pastLinkYouLead: 'agência de automação de marketing sediada em Lisboa',
      pastB: ', a construir um tema HubSpot para uma das maiores seguradoras de Portugal; numa ',
      pastLinkTC: 'start-up holandesa',
      pastC: ', numa plataforma Drupal; numa ',
      pastLinkGlintt: 'empresa portuguesa de software de saúde',
      pastD:
        ', com PL/SQL e Oracle; e numa agência web do Porto, a construir aplicações Laravel e Node.js com MySQL. Tudo começou com uma licenciatura em Tecnologias da Comunicação Multimédia no ',
      pastLinkIsmai: 'ISMAI',
      pastE: '.',
      skillsIntro: 'Aqui estão algumas tecnologias com que tenho trabalhado recentemente:',
    },
    jobs: {
      heading: 'Onde Trabalhei',
      list: [
        {
          company: 'Visma',
          url: 'http://www.visma.com/',
          title: 'Lead Frontend Developer',
          range: 'Abril 2023 - Outubro 2026',
          bullets: [
            'Construí o tema HubSpot personalizado e a biblioteca de componentes partilhada que suportam os websites de mais de 50 empresas do grupo Visma, todos em conformidade com WCAG',
            'Desenvolvi funcionalidades de backend com HubSpot serverless functions e HubDB, incluindo enriquecimento de dados via API em formulários',
            'Introduzi agentic AI no fluxo de trabalho com o Claude Code (comandos personalizados, um gerador de módulos), entregando funcionalidades como um mega menu com várias variantes',
            'Fui responsável pelo projeto de ponta a ponta — planeamento e entrega no Jira, a pipeline de releases em Azure DevOps, QA e apoio às equipas internas que constroem sobre o tema',
          ],
        },
        {
          company: 'YouLead',
          url: 'https://www.youlead.pt/',
          title: 'Frontend Developer',
          range: 'Julho 2022 - Março 2023',
          bullets: [
            'Construí um tema HubSpot personalizado para uma das principais seguradoras de Portugal a partir de designs em Figma, com foco em performance, acessibilidade e SEO',
          ],
        },
        {
          company: 'Freelancer',
          url: 'http://serpapinto.pt/',
          title: 'Web Developer',
          range: '2013 - Atual',
          bullets: [
            'Entreguei websites e aplicações web para vários clientes com HTML, CSS, JavaScript, PHP, Node.js, React, Shopify e WordPress',
          ],
        },
        {
          company: 'TechnologyCatalogue.com',
          url: 'https://www.technologycatalogue.com/',
          title: 'Frontend Web Developer',
          range: 'Março 2020 - Junho 2022',
          bullets: [
            'Desenvolvi e mantive a plataforma com Drupal, Sass e templates Twig numa equipa distribuída, com GitLab e Jira',
          ],
        },
        {
          company: 'Glintt',
          url: 'https://glintt.com/',
          title: 'Software Developer',
          range: 'Maio 2017 - Agosto 2018',
          bullets: [
            'Desenvolvimento de backend e base de dados para software empresarial e de saúde com PL/SQL em Oracle, e Oracle Forms',
            'Comecei como estagiário na Glintt Software e passei depois para a Glintt Healthcare',
          ],
        },
        {
          company: 'Fastluza',
          url: 'https://fastluza.com/',
          title: 'Web Developer',
          range: 'Fevereiro 2016 - Março 2017',
          bullets: [
            'Construí várias aplicações Laravel e Node.js com MySQL, além de websites WordPress, com JavaScript (jQuery) no front end',
            'Comecei como estagiário e passei depois para Web Developer',
          ],
        },
      ],
    },
    featured: {
      heading: 'Algumas Coisas Que Construí',
      overline: 'Projeto em Destaque',
      sitesLabel: 'Sites em produção com o tema',
      learnMore: 'Saber Mais',
      courseLink: 'Link do curso',
      githubLink: 'Link do GitHub',
      externalLink: 'Link externo',
      prevSites: 'Sites anteriores',
      nextSites: 'Sites seguintes',
      descriptions: {
        'HomeBase App':
          'App doméstica para a minha casa, construída em grande parte com o Claude Code. Controla as minhas luzes Govee e os meus dispositivos Xiaomi, regista refeições e nutrição, sugere receitas com base no que há na despensa e cria a lista de compras a partir das minhas receitas favoritas, obtidas através da API Spoonacular. Partilhada por casa com Firebase, com um assistente de AI integrado.',
        'Hermes Personal Assistant':
          'Um agent de AI sempre ligado num MacBook antigo, com a sua própria conta de Gmail. Lê o meu calendário e os emails que lhe reencaminho para preparar um resumo matinal, gere os meus lembretes no Notion, liga-se à minha app doméstica e continua a programar nos meus projetos através do Claude Code quando estou fora.',
        'HubSpot Demo Theme':
          'Site de demonstração da plataforma HubSpot que construí na Visma, usada por mais de 50 empresas do grupo: tema e biblioteca de componentes partilhados no front end, serverless functions e HubDB no back end. Mostra todos os módulos e as suas funcionalidades.',
        'Ok TeleSeguros':
          'Tema HubSpot para um projeto no qual contribuí como developer, entregando soluções à medida para apoiar a presença digital da empresa.',
        'TechnologyCatalogue.com':
          'Uma plataforma Drupal (PHP) para fornecedores, consultores e utilizadores de tecnologia energética. Desenvolvi funcionalidades-chave como sistemas de votação e filtros de pesquisa, e trabalhei numa remodelação completa da plataforma, entre outras. Também liderei frequentemente reuniões internas e externas.',
      },
    },
    projects: {
      heading: 'Outros Projetos Dignos de Nota',
      archiveLink: 'ver o arquivo',
      githubLink: 'Link do GitHub',
      externalLink: 'Link externo',
      showMore: 'Mostrar Mais',
      showLess: 'Mostrar Menos',
      descriptions: {
        Cavalinho:
          'Ajudei os senior developers da Fastluza a construir uma loja de ecommerce para uma marca portuguesa. Trabalhei em algumas pequenas funcionalidades e na gestão de conteúdos.',
        Comporto:
          'Desenvolvi algumas funcionalidades de front-end, apoiando os senior devs. Também trabalhei na gestão de conteúdos.',
        'Dev Connector':
          'Projeto do curso MERN da Udemy: uma rede social para developers com autenticação, perfis e publicações.',
        'Hermes Personal Assistant':
          'Agent de AI sempre ligado num MacBook antigo. Lê o meu calendário, resume os emails reencaminhados num briefing matinal, gere lembretes no Notion, liga-se à minha app doméstica e programa nos meus projetos através do Claude Code.',
        'AI Software Factory':
          'Pipeline de agents com Claude Code e Orca usando git worktrees: um agent pega numa issue, implementa-a, revê o código, testa a UI e abre um pull request para revisão humana. Uso evals para medir a qualidade do resultado.',
        'HomeBase App':
          'App doméstica para a minha casa, construída em grande parte com o Claude Code. Controla as minhas luzes Govee e os meus dispositivos Xiaomi, regista refeições e nutrição, sugere receitas com base no que há na despensa e cria a lista de compras a partir das minhas receitas favoritas, obtidas através da API Spoonacular. Partilhada por casa com Firebase, com um assistente de AI integrado.',
        Evertis:
          'Responsável por atualizar algumas funcionalidades e conteúdos para este cliente.',
        FastMex:
          'Trabalhei e ajudei a construir esta plataforma. Também trabalhei na gestão de conteúdos e em pesquisa.',
        Glintt:
          'Parte da equipa de desenvolvimento e suporte em várias plataformas PL/SQL do software de saúde da Glintt.',
        'Novo Atalho':
          'Ajudei a desenvolver algumas funcionalidades neste website de ecommerce e trabalhei também com o gestor de conteúdos.',
        'Ok TeleSeguros':
          'Tema HubSpot para um projeto no qual contribuí como developer, entregando soluções à medida para apoiar a presença digital da empresa.',
        'TechnologyCatalogue.com':
          'Trabalhei e ajudei a construir várias plataformas com Drupal, JavaScript e Sass.',
        Valtorq:
          'Construí um website em WordPress para apresentar os produtos e serviços do cliente. Trabalhei em todos os aspetos de raiz, em conjunto com o cliente.',
        'Visma HubSpot Theme':
          'Site de demonstração da plataforma HubSpot que construí na Visma, usada por mais de 50 empresas do grupo, com todos os módulos e as suas funcionalidades.',
      },
    },
    contact: {
      overline: 'O Que Se Segue?',
      title: 'Entra em Contacto',
      body:
        'Estou disponível de imediato para uma nova função full stack, por isso não hesites em contactar-me. Quer tenhas uma oportunidade de emprego ou apenas uma questão, farei o meu melhor para te responder!',
      cta: 'Contacta-me',
    },
    archive: {
      title: 'Arquivo',
      subtitle: 'Uma grande lista de coisas em que trabalhei',
      year: 'Ano',
      titleCol: 'Título',
      madeAt: 'Feito em',
      builtWith: 'Construído com',
      link: 'Link',
      externalLink: 'Link externo',
      githubLink: 'Link do GitHub',
      appStoreLink: 'Link da Apple App Store',
      playStoreLink: 'Link da Google Play Store',
    },
  },
};

export default translations;
