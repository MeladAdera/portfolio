export function useConstants() {
  // Contact isn't listed: the nav renders it as a button that scrolls to the contact band
  const navigation = [
    {
      id: 1,
      name: "Projects",
      href: "/projects",
    },
    {
      id: 2,
      name: "About",
      href: "/about",
    },
  ];

  // `icon` picks the icon shown on each group's card (mapped in pages/About.vue)
  const skills = [
    {
      name: "Frontend",
      icon: "frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Vite",
        "Tailwind CSS",
        "shadcn/ui",
        "Material UI",
        "Framer Motion",
        "Zustand",
        "TanStack Query",
        "React Router",
        "React Hook Form",
        "Zod",
        "i18n",
        "HTML & CSS",
      ],
    },
    {
      name: "Backend & data",
      icon: "backend",
      items: [
        "Node.js",
        "NestJS",
        "Express",
        "REST APIs",
        "JWT auth",
        "bcrypt",
        "Multer",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
      ],
    },
    {
      name: "Testing & tools",
      icon: "tools",
      items: ["Jest", "Cypress", "Git & GitHub", "Docker"],
    },
  ];

  // ---------------------------------------------------------------------------
  // About page: "Melad, layer by layer". All of this text is a draft to edit.
  // ---------------------------------------------------------------------------

  // the five chapters, from the surface down to the core; `anchor` is the section id
  const layers = [
    {
      anchor: "who-i-am",
      name: "Interface",
      title: "The part you meet first.",
      summary: "Who I am, before any code.",
    },
    {
      anchor: "working-with-me",
      name: "API",
      title: "How to work with me.",
      summary: "What working together with me looks like.",
    },
    {
      anchor: "how-i-think",
      name: "Logic",
      title: "How I think.",
      summary: "Four principles I try to follow in every project.",
    },
    {
      anchor: "how-i-handle-data",
      name: "Data",
      title: "What I pay attention to.",
      summary:
        "The information behind an application matters as much as the screens on top of it.",
    },
    {
      anchor: "foundation",
      name: "Foundation",
      title: "What everything stands on.",
      summary: "The path that got me here, and the habits that keep me going.",
    },
  ];

  // Layer 01: Interface
  const intro = {
    name: "Melad Adera",
    role: "Full Stack Developer",
    paragraphs: [
      "I'm a developer from Latakia, Syria. What I enjoy most is understanding how a system works as a whole, not just the part in front of me.",
      "That's why I like building complete web applications, from the data underneath to the screen people use. When I understand every layer, I can make them work well together.",
    ],
  };

  // Layer 02: API (working with me)
  const facts = [
    { label: "Where I am", text: "Based in Latakia, Syria, on UTC+3." },
    { label: "Languages", text: "Arabic (native) and English." },
    {
      label: "Availability",
      text: "Open to full-time and freelance opportunities.",
    },
  ];
  const collaboration = [
    "I believe good collaboration starts with clear expectations, honest communication, and keeping everyone informed.",
    "I'd rather agree on realistic expectations at the start and share progress along the way than surprise anyone at the end.",
  ];

  // Layer 03: Logic (how I think)
  const principles = [
    {
      title: "Understand why, not just how.",
      text: "When something works, I want to know why it works. That makes it easier to fix when it breaks, and to explain to the next developer.",
      example:
        "Since my first step into software, I've studied how technologies and systems work, not only how to use them.",
    },
    {
      title: "Own the whole feature.",
      text: "A feature isn't finished until the data, the API and the screen all work together.",
      example:
        "On SportBooker I built screens for players, operators and admins, and also worked on the NestJS APIs, PostgreSQL migrations and auth flows behind them.",
    },
    {
      title: "Plan for bad networks.",
      text: "Real users don't always have a fast, stable connection, so the app should keep working when things go wrong.",
      example:
        "The Inventory Distribution System works offline: sales and stock changes are queued and synced when the connection comes back.",
    },
    {
      title: "Leave code cleaner.",
      text: "Every change is a chance to make the code easier for the next person to understand.",
      example:
        "Much of my freelance work on Khamsat was refactoring messy and AI-generated code into clean, maintainable solutions.",
    },
  ];

  // Layer 04: Data (what I pay attention to)
  const dataPoints = [
    {
      title: "Consistent data.",
      text: "Numbers people rely on should stay correct over time.",
      example:
        "In the inventory system, money and stock are kept in immutable ledgers, and each sale keeps a snapshot of its cost.",
    },
    {
      title: "Structure before code.",
      text: "I think about the database structure before building the feature on top of it.",
      example:
        "The inventory platform started from a multi-tenant model for warehouse admins, shop owners and employees.",
    },
    {
      title: "Understanding how data moves.",
      text: "I follow data from the moment it's entered to every place it ends up.",
      example:
        "In the inventory system, data moves from order to approval, shipment, receipt and stock sync, and changes made offline sync back when the connection returns.",
    },
    {
      title: "Making sure the interface and backend agree.",
      text: "The screen and the API should mean the same thing by the same data.",
      example:
        "On SportBooker I connected the frontend to the APIs for authentication, bookings, schedules and users, and worked on the migrations behind them.",
    },
  ];
  const education = [
    {
      school: "Tishreen University",
      degree: "Computer and Control Engineering",
    },
  ];

  // Layer 05: Foundation
  const journey = [
    {
      title: "Where it all began",
      text: "Three years of studying Computer and Control Engineering at Tishreen University, and one question: how could I create real value from what I was learning?",
    },
    {
      title: "Learning the fundamentals",
      text: "About two years ago I started studying technologies and systems seriously, to understand not only how things work, but why.",
    },
    {
      title: "First real projects",
      text: "Projects of my own, like Shopverse, an online store with a customer storefront and an admin dashboard.",
    },
    {
      title: "Working with clients",
      text: "Freelancing on Khamsat through 2025: client web apps, Figma designs turned into pages, and messy code made maintainable.",
    },
    {
      title: "More complex systems",
      text: "SportBooker, a multi-tenant booking platform for the Syrian community, and then the Inventory Distribution System.",
    },
    {
      title: "The goal",
      text: "To understand the systems I build, learn from my mistakes and keep improving. I'm still learning, and still building.",
    },
  ];
  const values =
    "Progress comes from consistency more than talent. I try to learn something every day, practise until it sticks, and treat every mistake as a lesson. Discipline is what turns curiosity into real skill.";
  const interests = ["Black tea", "Journaling", "Gym and sports", "Music"];

  // story cards for components/StoryCarousel.vue (not on a page right now).
  // Put each photo in public/story/ under the name in `image`; until that file
  // exists the card shows `icon` instead. Photos are 4:5 (1080 x 1350).
  const story = [
    {
      keyword: "Foundation",
      title: "Where it all",
      accent: "began.",
      image: "/story/01-foundation.jpg",
      alt: "An engineering student's desk at night with textbooks and a circuit board",
      icon: "foundation",
      body: [
        "My story began after three years of studying Computer and Control Engineering at Tishreen University.",
      ],
    },
    {
      keyword: "Curiosity",
      title: "Searching for",
      accent: "meaning.",
      image: "/story/02-curiosity.jpg",
      alt: "A person sitting by a window at night, looking at the city lights",
      icon: "curiosity",
      body: [
        "Throughout those years, I kept asking myself one question:",
        {
          quote:
            "How could I create real value from everything I was learning?",
        },
        "I didn't just want knowledge. I wanted to put it into practice.",
      ],
    },
    {
      keyword: "Direction",
      title: "A turning",
      accent: "point.",
      image: "/story/03-direction.jpg",
      alt: "A compass on a dark desk next to a closed laptop",
      icon: "direction",
      body: [
        "My curiosity, and advice from a friend in the same field, pushed me to take a different path. I wanted to stop wasting my potential and become someone disciplined, curious and committed to learning.",
      ],
    },
    {
      keyword: "First build",
      title: "My first",
      accent: "step.",
      image: "/story/04-first-build.jpg",
      alt: "Hands typing on a laptop with code on the screen",
      icon: "build",
      body: [
        "About two years ago, I took my first step toward becoming a software engineer. I studied technologies and systems, built projects and learned from what I made. I wanted to understand not only how things work, but why.",
      ],
    },
    {
      keyword: "Persistence",
      title: "The",
      accent: "journey.",
      image: "/story/05-persistence.jpg",
      alt: "A desk late at night with sticky notes, crumpled paper and an empty mug",
      icon: "persistence",
      body: [
        "The road wasn't easy. There were problems I didn't know how to solve, and progress was often slower than I expected. But every challenge taught me something, and little by little I built discipline and a deeper curiosity.",
      ],
    },
    {
      keyword: "Growth",
      title: "The",
      accent: "goal.",
      image: "/story/06-growth.jpg",
      alt: "Sunrise light on a tidy desk with a laptop, a plant and books",
      icon: "growth",
      body: [
        "My goal was never just to become a software engineer. I want to understand the systems I build, learn from my mistakes and keep improving. The journey is still going: I'm still learning, and still building.",
      ],
    },
  ];

  // each project gets a card (home and /projects) and a case study at /projects/[slug].
  // the first four techStack items are shown on the card.
  // add `screenshot: "/project-ss/<file>"` to show a screenshot on the case study.
  const projects = [
    {
      slug: "inventory",
      title: "Inventory Distribution System",
      status: "Live · in development",
      cardColor: "#312e81",
      summary:
        "Warehouse-to-shop platform with an offline-first PWA, customer credit ledgers and weighted-average costing.",
      intro:
        "A multi-tenant platform that connects a central warehouse with multiple retail shops, covering distribution, sales, customer credit and analytics in one place.",
      audience: "Warehouse admins, shop owners and their employees",
      overview:
        "Warehouses and retail shops run on disconnected tools, with customer credit tracked informally across paper and memory. This platform connects the central warehouse with every shop in one system, so owners see inventory, credit and profit across all shops while each shop sees only its own data. Ordering and reporting stay central, and sales keep working even when a shop's connection drops.",
      highlights: [
        {
          icon: "offline",
          title: "Keeps working offline",
          text: "An offline-first PWA. Sales and stock changes queue in IndexedDB and replay with conflict resolution when the connection comes back, so a shop never stops selling.",
        },
        {
          icon: "ledger",
          title: "Customer credit you can audit",
          text: "Partial payments, debt tracking and aging reports run on an immutable ledger. FIFO payment allocation keeps every balance auditable as debts age and payments arrive.",
        },
        {
          icon: "chart",
          title: "Profit reports that stay correct",
          text: "Weighted-average costing snapshots each transaction's cost at the time of sale. Past profit stays correct even when supplier prices change later.",
        },
      ],
      built: [
        "The multi-tenant model for warehouse admins, shop owners and employees.",
        "The distribution flow end to end: order, approval, shipment, receipt and stock sync, each step in a transaction, with safeguards against negative stock and invalid updates.",
        "IndexedDB queues offline POS sales and stock changes for replay on reconnect, plus FIFO allocation, debt tracking, aging reports, immutable ledgers and moving-average costing snapshots.",
        "Role-based access control, multilingual support, analytics dashboards and audit logging.",
      ],
      techStack: [
        "Next.js",
        "NestJS",
        "PostgreSQL",
        "IndexedDB",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "TanStack Query",
        "Zustand",
        "Docker",
      ],
      urlLink: "https://alyamen-distribution-system.vercel.app",
      demoLink: "https://alyamn-demo.vercel.app/",
    },
    {
      slug: "sportbooker",
      // non-breaking space so a wrapped title never starts a line with "·"
      title: "SportBooker · Syria Sport",
      status: "Live product",
      cardColor: "#115e59",
      summary:
        "Multi-tenant sports booking for the Syrian community, with tenant subdomains, roles and English and Arabic.",
      intro:
        "A multi-tenant sports booking platform for the Syrian community, live as Syria Sport on SportBooker.",
      audience: "Players, operators and admins",
      overview:
        "Multi-tenant sports booking for the Syrian community, live as Syria Sport. Each organization runs on its own subdomain, so clubs stay isolated. Players book sessions, operators manage schedules, and admins manage users and roles across the platform.",
      highlights: [
        {
          icon: "tenants",
          title: "A subdomain per organization",
          text: "Each organization runs on its own subdomain, keeping clubs isolated. Role-based access separates players, operators and admins on every tenant.",
        },
        {
          icon: "language",
          title: "English and Arabic",
          text: "i18n serves the app in English and Arabic. The Syrian community can use SportBooker in the language they prefer.",
        },
        {
          icon: "stack",
          title: "Frontend and backend",
          text: "React powers the responsive frontend. NestJS APIs, PostgreSQL migrations and seed data handle bookings, schedules and auth flows on the backend.",
        },
      ],
      built: [
        "Responsive UIs for players, operators and admins.",
        "REST API integration for authentication, bookings, schedules and user management.",
        "Reusable React components with Zustand for centralized state.",
        "NestJS backend services, PostgreSQL database design, migrations and seed data.",
      ],
      techStack: [
        "React",
        "NestJS",
        "PostgreSQL",
        "TypeScript",
        "Vite",
        "Zustand",
        "REST APIs",
        "i18n",
      ],
      demoLink: "https://sport-booker-frontend.vercel.app/",
      githubLink: "https://github.com/MeladAdera/SportBooker-frontend",
      githubLinkBackend: "https://github.com/MeladAdera/SportBooker-backend",
    },
    {
      slug: "shopverse",
      title: "Shopverse",
      status: "Live demo",
      cardColor: "#3730a3",
      summary:
        "Storefront and admin dashboard with filters, cart, checkout and order history.",
      intro:
        "An online store with a customer storefront and an admin dashboard, built as a personal project.",
      audience: "Shoppers and store admins",
      overview:
        "A customer storefront plus an admin dashboard, built as a personal project. Shoppers browse the catalog with filters, add items to a cart, check out and review past orders. Store admins manage products and users from their own dashboard.",
      highlights: [
        {
          icon: "cart",
          title: "The whole shopping flow",
          text: "Shoppers browse a filtered catalog and add items to a cart. Checkout completes the order end to end.",
        },
        {
          icon: "account",
          title: "Customer accounts",
          text: "Customers can sign in to their accounts. Order history lets them review every past purchase.",
        },
        {
          icon: "admin",
          title: "Admin dashboard",
          text: "Admins create, edit and delete products from the dashboard. User management keeps customer accounts under control.",
        },
      ],
      built: [
        "The React storefront and admin dashboard, with TanStack Query for server data.",
        "The Express API and PostgreSQL database behind it.",
        "A demo mode so the store can be previewed without the API running.",
      ],
      techStack: [
        "React",
        "Express",
        "PostgreSQL",
        "TanStack Query",
        "TypeScript",
        "Vite",
      ],
      urlLink: "https://shopverse-front-end.vercel.app/",
      githubLink: "https://github.com/MeladAdera/shopverse--front-end",
      githubLinkBackend: "https://github.com/MeladAdera/shopverse-backend",
    },
    {
      slug: "joho",
      title: "J.H.O Atelier & Lab",
      status: "Live product",
      cardColor: "#DB2777",
      summary:
        "A three-page digital experience that transforms a bespoke clothing label’s creative identity into an immersive brand journey, from the first sketch to the finished garment.",
      intro:
        "Turning a clothing label into a digital experience that tells its story, showcases its creations, and connects visitors with the creative process behind every garment.",
      audience: "Shoppers and bespoke commission clients",
      overview:
        "J.H.O Atelier & Lab is a bespoke clothing brand website built as a distinctive digital identity rather than a conventional storefront. It unfolds across three connected pages — an animated idea-to-garment journey on Home, a curated clothing archive on Collection, and an interactive Three.js recreation of the brand’s creative room in My Little World — all bilingual in English and Arabic.",
      highlights: [
        {
          icon: "language",
          title: "Arabic and English",
          text: "The experience is fully bilingual through next-intl with page-level translation files and content validation. English and Arabic readers share one consistent source of truth.",
        },
        {
          icon: "stack",
          title: "Next.js frontend",
          text: "Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP, Three.js, and next-intl. Frontend only, no backend.",
        },
        {
          icon: "account",
          title: "Creative brand identity",
          text: "The visual language blends ateliers, design archives, and laboratories through numbered stages, specimen references, and technical annotations. Components are organized by page to keep each experience self-contained.",
        },
      ],
      built: [
        "A GSAP timeline transforms a hand-drawn sketch into a polished vector and finally a photograph of the finished garment, with manual pause and replay controls.",
        "An interactive Three.js diorama recreates the brand’s creative room with five camera waypoints, drag-to-orbit controls, scroll-based zoom, and Three.js pinned to v0.149.0 for consistent lighting and color.",
        "A curated collection archive guides visitors through clothing divisions, seasons, and individual designs with fit information and editorial presentation.",
        "Page-level English and Arabic translations via next-intl, with a pre-build validation script checking translation consistency and image paths.",
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Three.js", "next-intl"],
      urlLink: "https://j-h-o.vercel.app/en",
    },
    {
      slug: "masahat-amal",
      title: "Masahat Amal · Hope Space",
      status: "Live · version one",
      cardColor: "#166534",
      summary:
        "A calm, Arabic-first place where Syrians write about their cities: wishes, needs and what got better. Moderated, private by design.",
      intro:
        "An independent place where every Syrian can write about their city: what they wish for, what it needs, and what is getting better.",
      audience: "Syrians writing about their cities, volunteers and people who need help",
      overview:
        "Voices about daily life in Syria are scattered across social media, mixed with politics and noise. Masahat Amal is one quiet place about cities and small, real things, where people are never ranked, scored or tracked. Each city has a tree, and every post is a leaf: a wish, a need or something that got better. Anyone can plant a leaf with no account, an admin reads it before it is published, and others tap \u00abme too\u00bb to say they feel the same. A free services feature connects volunteers such as doctors, teachers, lawyers and translators with people who need their help. I designed and built it alone in about three days.",
      highlights: [
        {
          icon: "account",
          title: "Private by design",
          text: "No IP addresses are stored. The browser keeps a random id and the API stores only a salted HMAC hash of it, used to limit posts to 5 a day and votes to one per leaf.",
        },
        {
          icon: "language",
          title: "Arabic first, ready for more",
          text: "Right-to-left layout with logical CSS, city names stored as JSON per language, and all text in message files, so adding a language does not mean rewriting pages.",
        },
        {
          icon: "admin",
          title: "Moderation before publishing",
          text: "Every leaf starts as pending. The admin screen has keyboard shortcuts, undo and a confirm step before delete. Volunteers are matched with help requests by hand to avoid spam and fake profiles.",
        },
      ],
      built: [
        "Product, design and full-stack development, alone, from the idea to version one online with 14 cities.",
        "A scrolling home story of five full-screen chapters: a growing vine, a dot map of Syria as the city picker, and a tree that blooms at the end. It respects reduced motion and works without JavaScript.",
        "A shareable Story image (1080 x 1920) drawn with canvas in the browser, because next/og breaks Arabic free text. Every leaf also has its own link and preview card for WhatsApp and Telegram.",
        "A NestJS API with plain SQL on PostgreSQL (controller, service, repository), unit tested with Vitest, plus the volunteer and help-request flow and the admin area.",
        "Fixed a scroll-snap rule that followed users to other pages, because Next.js keeps a page you left hidden in the document.",
      ],
      techStack: [
        "Next.js",
        "NestJS",
        "PostgreSQL",
        "Tailwind CSS",
        "shadcn/ui",
        "next-intl",
        "Vitest",
        "Vercel",
        "Neon",
      ],
      urlLink: "https://hope-space.vercel.app/",
    },
  ];

  // `project` links a role to its case study, which also reads its role and dates from here
  const timeline = [
    {
      role: "Full Stack Developer",
      company: "Inventory Distribution System",
      duration: "May 2026 – Dec 2026",
      summary:
        "Multi-tenant warehouse and retail platform that keeps working offline.",
      project: "inventory",
    },
    {
      role: "Full Stack Developer",
      company: "SportBooker",
      duration: "Jan 2026 – Apr 2026",
      summary:
        "Booking flows, roles and tenant routing for players, operators and admins.",
      project: "sportbooker",
    },
    {
      role: "Freelance Full Stack Developer",
      company: "Khamsat",
      duration: "Jan 2025 – Dec 2025",
      summary:
        "Client apps, Figma-to-frontend builds and cleanup of messy codebases.",
    },
  ];

  // short list shown on the home page
  const featuredStack = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Tailwind CSS",
    "Docker",
  ];

  return {
    navigation,
    skills,
    layers,
    intro,
    facts,
    collaboration,
    principles,
    dataPoints,
    education,
    journey,
    values,
    interests,
    story,
    projects,
    timeline,
    featuredStack,
  };
}
