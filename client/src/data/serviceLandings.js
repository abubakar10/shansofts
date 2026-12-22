/**
 * Rich SEO/conversion copy for /services/:slug pages.
 * Kept separate from icon/meta service records to avoid huge diffs in services.js.
 * Only claims supported by site capabilities and portfolio; no invented stats.
 */

const defaultProcess = [
  {
    title: 'Discovery',
    text: 'Clarify users, constraints, success metrics and what “done” means before estimating sprints.',
  },
  {
    title: 'Plan & architecture',
    text: 'Written scope, stack choices, milestones and commercial model you can approve internally.',
  },
  {
    title: 'Build with demos',
    text: 'Staging URLs, pull-request discipline and visible progress every cycle.',
  },
  {
    title: 'Launch & support',
    text: 'Production release, documentation and optional retainer for iteration.',
  },
]

export const serviceLandings = {
  'custom-software': {
    eyebrow: 'Custom software development',
    h1: 'Custom Software Development Company for Business Workflows',
    subtitle:
      'ERP-lite systems, CRMs, portals and internal tools built around how your team actually works — not a rigid off-the-shelf box.',
    seoTitle: 'Custom Software Development Company | ERP & CRM',
    seoDescription:
      'Custom software development company for USA, UK, Australia and Europe: ERP-lite systems, CRMs and portals built around your workflows, with code you own.',
    intro: [
      'When spreadsheets and mismatched SaaS tools slow your team down, custom software development is how you reclaim the workflow. Shansofts builds bespoke systems — portals, CRMs, ops tools and dashboards — scoped to the processes that create revenue or reduce risk for your business.',
      'Buyers in the USA, UK, Australia and Europe comparing a custom software development company usually need phased delivery, clear ownership of data models, and integrations with tools they already use. We start with one high-value module, prove it in staging, then expand.',
    ],
    idealFor: [
      'Operators replacing spreadsheet chaos with role-based tools',
      'Companies that outgrew rigid SaaS but are not ready for a mega-ERP',
      'Product and IT leaders who need integrations, reporting and access control',
      'Teams in the USA, UK, Australia and Europe that want English-first delivery and milestone demos',
    ],
    processTitle: 'Custom software process',
    process: defaultProcess,
    tech: ['React', 'Node.js', 'PostgreSQL', 'MongoDB', 'REST APIs', 'Azure', 'TypeScript'],
    engagement: [
      'Fixed-scope first module / MVP',
      'Phased roadmap after a paid discovery',
      'Dedicated capacity for ongoing product work',
      'Optional maintenance after launch',
    ],
    relatedProjectSlugs: ['cpanel-for-less', 'oneup-dashboard', 'falcon-housing-erp'],
    sections: [
      {
        title: 'What custom software includes',
        paragraphs: [
          'Most engagements combine workflow design, authenticated apps, admin tools and reporting. We avoid boiling the ocean: the first release should change a real business metric or unblock a painful manual process.',
        ],
        bullets: [
          'ERP-lite and CRM-style systems tailored to your roles',
          'Internal portals and customer-facing dashboards',
          'Integrations with payments, email, CRMs and file storage',
          'Legacy modernization when a rewrite would be too risky',
        ],
      },
      {
        title: 'Business outcomes we optimize for',
        paragraphs: [
          'Custom software only pays off when it is maintainable. We emphasize clear data models, role-based access, staging discipline and documentation so your team — or a future partner — can operate the product without tribal knowledge.',
        ],
      },
    ],
    ctaTitle: 'Need software that matches your workflow?',
    ctaBody: 'Share the process you want to replace. We will recommend a phased scope you can approve.',
    faqs: [
      {
        q: 'When should I choose custom software instead of SaaS?',
        a: 'When your workflow is a competitive advantage or too specialized for off-the-shelf tools — and you are willing to own the product. If a mature SaaS covers 90% of needs cheaply, we will say so.',
      },
      {
        q: 'Do you build entire ERPs from scratch?',
        a: 'We typically ship ERP-lite modules that solve the painful slice first (inventory, approvals, CRM, reporting), then expand. Full “everything ERP” rewrites are rarely the best first move.',
      },
      {
        q: 'Who owns the code and data?',
        a: 'You do. Repositories and cloud accounts stay under your organization, with documentation for handoff.',
      },
      {
        q: 'Can companies outside the US hire you remotely for custom software?',
        a: 'Yes. We deliver with English-first communication, overlap with your business hours and weekly demos suitable for stakeholders in the USA, UK, Australia and Europe.',
      },
    ],
  },

  'mobile-app-development': {
    eyebrow: 'Mobile app development',
    h1: 'Mobile App Development Company — React Native & Flutter',
    subtitle:
      'Cross-platform iOS and Android apps with shared design systems, store readiness and the same engineering bar as our web work.',
    seoTitle: 'Mobile App Development Company | iOS & Android',
    seoDescription:
      'Mobile app development company for iOS and Android: React Native and Flutter apps with store launch, payments and offline support for USA, UK, AU and EU clients.',
    intro: [
      'Product teams in the USA, UK, Australia and Europe searching for a mobile app development company usually need one codebase that feels native, ships to both stores, and connects cleanly to existing APIs. Shansofts builds React Native and Flutter apps with that commercial reality in mind.',
      'We cover UX flows, authentication, push notifications, payments and store submission support — so “mobile” is not a thin wrapper around a website.',
    ],
    idealFor: [
      'Startups launching iOS + Android without two native teams',
      'Businesses extending a web product to field or consumer apps',
      'Teams that need store submission help and release discipline',
    ],
    process: defaultProcess,
    tech: ['React Native', 'Flutter', 'JavaScript', 'TypeScript', 'REST APIs', 'Push notifications'],
    engagement: ['Fixed MVP build', 'Dedicated mobile capacity', 'Maintenance & store updates'],
    relatedProjectSlugs: ['hiresync', 'hrm-system'],
    sections: [
      {
        title: 'React Native and Flutter delivery',
        paragraphs: [
          'We help you choose based on your existing web stack, hiring plans and UI needs — then ship a vertical slice users can install from TestFlight or internal tracks before a full store launch.',
        ],
        bullets: [
          'Shared components with your web design system when useful',
          'Offline-friendly patterns for field workflows',
          'Payments, auth and notification hooks',
          'Store listing and release checklist support',
        ],
      },
    ],
    ctaTitle: 'Planning a mobile launch?',
    ctaBody: 'Tell us iOS, Android or both — and whether you already have APIs. We will outline a realistic MVP path.',
    faqs: [
      {
        q: 'Should I choose React Native or Flutter?',
        a: 'React Native often wins when your web team already lives in React. Flutter is strong for highly custom UI. We recommend based on your team and product, not fashion.',
      },
      {
        q: 'Do you submit apps to the App Store and Google Play?',
        a: 'We support store-ready builds, listing assets coordination and submission checklists. Apple/Google account ownership stays with you.',
      },
      {
        q: 'Can mobile share a backend with our web app?',
        a: 'Yes — that is the preferred path. Shared APIs keep costs down and features consistent across channels.',
      },
    ],
  },

  'cloud-devops': {
    eyebrow: 'Cloud & DevOps',
    h1: 'AWS DevOps & Cloud Services for Reliable Releases',
    subtitle:
      'CI/CD, staging, IAM hardening and monitoring so your product team can ship weekly without Friday-night firefighting.',
    seoTitle: 'AWS DevOps Consulting & Cloud CI/CD Services',
    seoDescription:
      'AWS DevOps consulting and cloud CI/CD for USA, UK, Australia and Europe teams: pipelines, containers, IAM hardening, monitoring and cost control.',
    intro: [
      'Cloud DevOps services matter when releases are risky, environments are tribal knowledge, or cloud bills grow without clarity. Shansofts sets up pipelines, staging/prod separation and monitoring so US teams can ship with confidence.',
      'We pair infrastructure work with the apps we build — so DevOps is not a disconnected consulting deck.',
    ],
    idealFor: [
      'Teams without a full platform squad yet',
      'Products that need staging and safer releases',
      'SMBs in the USA, UK, Australia and Europe planning an AWS migration or cleanup',
    ],
    process: defaultProcess,
    tech: ['AWS', 'Azure', 'GCP', 'Docker', 'CI/CD', 'GitHub Actions', 'Monitoring'],
    relatedProjectSlugs: ['cpanel-for-less', 'mavmet-automation-platform'],
    sections: [
      {
        title: 'What we typically set up',
        bullets: [
          'CI/CD pipelines with reviewable deploys',
          'Staging and production separation',
          'IAM least-privilege access patterns',
          'Budgets, alerts and basic observability',
          'Documented runbooks for your team',
        ],
      },
    ],
    ctaTitle: 'Need safer cloud releases?',
    ctaBody: 'Describe your current hosting and release pain. We will propose a focused DevOps sprint.',
    faqs: [
      {
        q: 'Do you only work on AWS?',
        a: 'AWS is common for our clients in every market we serve, but we also work with Azure and GCP depending on where your accounts already live.',
      },
      {
        q: 'Will you take over our cloud accounts?',
        a: 'No — accounts stay yours. We implement with least-privilege access and document how to operate day to day.',
      },
    ],
  },

  'ai-solutions': {
    eyebrow: 'AI software & automation',
    h1: 'AI Software Development with Measurable Workflow ROI',
    subtitle:
      'LLM features, copilots and document automation attached to real products — with evaluation, logging and access control.',
    seoTitle: 'AI Software Development Company | LLM Apps',
    seoDescription:
      'AI software development company building LLM assistants, document extraction and workflow automation with evaluation and access control. USA, UK, AU and EU.',
    intro: [
      'AI software development only helps when it saves time or money inside a real workflow. Shansofts adds LLM features to products you own — assistants, extraction, classification and routing — with evaluation and logging so you can tell if it works.',
      'We avoid “chatbot for the sake of a chatbot.” If a simpler rule-based automation wins, we will say so.',
    ],
    idealFor: [
      'Product teams adding AI to an existing app',
      'Ops teams drowning in documents or tickets',
      'Buyers who want governed AI, not a weekend prototype',
    ],
    process: defaultProcess,
    tech: ['LLM APIs', 'Node.js', 'React', 'Evaluation harnesses', 'Logging', 'Access control'],
    sections: [
      {
        title: 'How we keep AI shipping safely',
        bullets: [
          'Clear success metrics before model work',
          'Human review paths where mistakes are costly',
          'Secrets and keys outside the client',
          'Logging for quality and cost visibility',
        ],
      },
    ],
    ctaTitle: 'Have a workflow AI could improve?',
    ctaBody: 'Describe the task and how you measure success today. We will propose a thin, testable feature.',
    faqs: [
      {
        q: 'Do you train custom models from scratch?',
        a: 'Most commercial wins use strong foundation models with retrieval, tooling and evaluation — not expensive custom training on day one.',
      },
      {
        q: 'Can AI features live inside our existing React/Node app?',
        a: 'Yes. That is the preferred path so users stay in one product experience.',
      },
    ],
  },

  ecommerce: {
    eyebrow: 'Ecommerce development',
    h1: 'Ecommerce Website Development for Growing Sellers',
    subtitle:
      'Custom storefronts, headless commerce and payment integrations when a theme is no longer enough.',
    seoTitle: 'Ecommerce Development Company | Custom Stores',
    seoDescription:
      'Ecommerce development company: custom storefronts, headless commerce and Shopify or Stripe integrations with checkout tuned for conversion. USA, UK, AU and EU.',
    intro: [
      'Ecommerce development company work starts when catalogs, checkout or operations outgrow a basic theme. Shansofts builds storefronts and commerce workflows with payments, inventory visibility and admin tools your ops team can run.',
      'We are honest about Shopify/WooCommerce versus custom: if a managed platform fits, we say so. Custom wins when your buying flow or operations are unique.',
    ],
    idealFor: [
      'Sellers needing custom checkout or B2B pricing',
      'Brands integrating inventory and fulfillment tools',
      'Teams comparing headless commerce vs theme customization',
    ],
    process: defaultProcess,
    tech: ['React', 'Node.js', 'Stripe', 'Shopify APIs', 'Headless commerce', 'REST APIs'],
    relatedProjectSlugs: ['toefit-ecommerce', 'cpanel-for-less'],
    sections: [
      {
        title: 'Ecommerce capabilities',
        bullets: [
          'Custom storefronts and catalog UX',
          'Payment integrations (including Stripe)',
          'Admin tools for orders and inventory visibility',
          'Checkout optimization focused on clarity and trust',
        ],
      },
    ],
    ctaTitle: 'Building or rebuilding a store?',
    ctaBody: 'Share catalog size, markets and payment needs. We will recommend custom vs platform-first.',
    faqs: [
      {
        q: 'Do you build WooCommerce and Shopify stores?',
        a: 'We integrate with commerce platforms and APIs when that is the right fit, and build custom/headless experiences when your flow needs it. WordPress/WooCommerce marketing sites are also available as a separate service.',
      },
      {
        q: 'Can you improve an existing store’s checkout?',
        a: 'Yes — starting with analytics, friction points and a scoped UX/engineering pass rather than a full rewrite.',
      },
    ],
  },

  'ui-ux-design': {
    eyebrow: 'UI/UX product design',
    h1: 'UI/UX Design for SaaS and Business Applications',
    subtitle:
      'Research-led wireframes, prototypes and design systems that map cleanly to React and mobile components.',
    seoTitle: 'UI UX Design Agency for SaaS Products',
    seoDescription:
      'UI UX design agency for SaaS teams: user research, wireframes, prototypes and design systems that map to React and mobile components, delivered remotely.',
    intro: [
      'A UI UX design agency partner should unblock engineering — not create pretty screens that cannot be built. Shansofts designs flows, prototypes and systems that map to React and mobile components.',
      'For multilingual products we plan layouts that can expand to additional languages (including US, UK, Australian and European English) without breaking structure.',
    ],
    idealFor: [
      'Founders validating flows before a large build',
      'Teams with engineering ready but UX unclear',
      'Products needing a maintainable design system',
    ],
    process: defaultProcess,
    tech: ['Figma', 'Design systems', 'Prototyping', 'Accessibility basics'],
    sections: [
      {
        title: 'Design deliverables',
        bullets: [
          'User flows and wireframes for critical paths',
          'Clickable prototypes for stakeholder demos',
          'Component-oriented specs for engineers',
          'Accessibility-minded defaults',
        ],
      },
    ],
    ctaTitle: 'Need UX before you write more code?',
    ctaBody: 'Book a design discovery focused on the one journey that matters most to revenue or retention.',
    faqs: [
      {
        q: 'Do you design and develop together?',
        a: 'Yes. Combined design + React/Node delivery reduces handoff waste. Design-only scopes are available when you have an internal engineering team.',
      },
    ],
  },

  cybersecurity: {
    eyebrow: 'Security & QA',
    h1: 'Software QA and Application Security Before Launch',
    subtitle:
      'Automated testing, security reviews and release gates so production stops being the first real test environment.',
    seoTitle: 'Software QA & Application Security Testing',
    seoDescription:
      'Software QA and application security testing: automated test suites, security reviews and release gates before launch for USA, UK, Australia and Europe teams.',
    intro: [
      'Buyers asking about software QA services usually had a painful launch or inherited a fragile codebase. Shansofts adds testing and security reviews alongside product delivery — not as an afterthought PDF.',
    ],
    idealFor: [
      'Teams launching customer-facing SaaS',
      'Products that need regression safety for weekly releases',
      'Buyers who want secure defaults and access control reviews',
    ],
    process: defaultProcess,
    tech: ['Automated testing', 'CI checks', 'Security reviews', 'Secure SDLC practices'],
    sections: [
      {
        title: 'Quality gates we recommend',
        bullets: [
          'Automated tests on critical paths',
          'Review culture on pull requests',
          'Staging verification before production',
          'Access control and secrets hygiene checks',
        ],
      },
    ],
    ctaTitle: 'Launching soon and need QA discipline?',
    ctaBody: 'Tell us your stack and release timeline. We will propose a practical test and review plan.',
    faqs: [
      {
        q: 'Do you offer formal penetration testing certifications?',
        a: 'We perform security-minded reviews and hardening as part of delivery. For regulated formal pen-tests, we can coordinate with specialized auditors while we fix findings in the product.',
      },
    ],
  },

  wordpress: {
    eyebrow: 'WordPress development',
    h1: 'WordPress Development Services for Business Websites',
    subtitle:
      'Custom WordPress sites for service businesses — clear structure, conversion-focused pages and maintainable builds you can update.',
    seoTitle: 'WordPress Development Company | Business Sites',
    seoDescription:
      'WordPress development company building fast, maintainable business sites with service pages, enquiry forms and Elementor builds for USA, UK, AU and EU firms.',
    intro: [
      'WordPress development services still make sense for many service businesses in the USA, UK, Australia and Europe that need fast content updates, clear service pages and strong calls to action — without building a full custom app.',
      'Shansofts delivers WordPress business websites with clean structure, responsive layouts and enquiry-focused UX. Live examples include Smart Property Checks, Mahnoor Dental, Progetto and related service sites in our portfolio.',
    ],
    idealFor: [
      'Service businesses that update content often',
      'Companies that need booking or enquiry-led pages',
      'Buyers who want WordPress without a fragile plugin mess',
      'Teams comparing WordPress vs custom React for a marketing site',
    ],
    process: defaultProcess,
    tech: ['WordPress', 'Elementor', 'HTML', 'CSS', 'JavaScript', 'SEO-friendly structure'],
    engagement: ['Project-based WordPress builds', 'Redesign / rebuild of existing WP sites', 'Content structure and launch support'],
    relatedProjectSlugs: [
      'smart-property-checks',
      'mahnoor-dental-clinic',
      'progetto-santadi',
      'terichmir-hunting',
    ],
    sections: [
      {
        title: 'Custom WordPress development (what we actually ship)',
        paragraphs: [
          'We focus on business websites: service pages, trust content, location/coverage sections where relevant, and conversion paths to contact or booking. We keep the stack maintainable so your team can edit pages without breaking the layout.',
        ],
        bullets: [
          'Custom WordPress / Elementor implementations',
          'Service and location-oriented content structures',
          'Mobile-responsive layouts',
          'Enquiry and booking-oriented CTAs',
          'Handoff so your staff can update content',
        ],
      },
      {
        title: 'WordPress vs custom React',
        paragraphs: [
          'Choose WordPress when marketing content velocity matters most. Choose custom React/Node when you need authenticated apps, complex workflows or a SaaS product. We help US buyers pick honestly — and we deliver both.',
        ],
      },
    ],
    ctaTitle: 'Need a professional WordPress website?',
    ctaBody: 'Send your industry, must-have pages and examples you like. We will propose a clear WordPress scope.',
    faqs: [
      {
        q: 'Do you hire out as a WordPress developer for clients outside the US?',
        a: 'Yes. We build and launch WordPress business sites remotely with clear English communication and a written scope.',
      },
      {
        q: 'Can you redesign an existing WordPress site?',
        a: 'Yes — including cleanup of bloated themes/plugins when that is blocking performance or edits.',
      },
      {
        q: 'Do you build WooCommerce stores?',
        a: 'For simple catalogs we can discuss WooCommerce. For complex commerce operations we often recommend a dedicated ecommerce approach — see our ecommerce development service.',
      },
      {
        q: 'Will I be able to edit pages myself?',
        a: 'Yes. Handoff includes how to update common pages. We avoid setups that only the original developer can touch.',
      },
    ],
  },
}

/** Expand web-development landing (authoritative) — React / Next / MERN / full-stack without extra URLs. */
export const webDevelopmentLandingExtra = {
  sectionsAppend: [
    {
      title: 'Hire React developers (without a bloated team)',
      paragraphs: [
        'Companies searching to hire React developers or React development services, in any of our markets, usually need production UI, state management discipline and API integration — not a framework lecture. We staff React work inside a delivery process with staging demos and code review.',
      ],
      bullets: [
        'Custom React applications and dashboards',
        'API-integrated portals and admin tools',
        'Performance and responsive UI polish',
        'Improvements to existing React codebases',
      ],
    },
    {
      title: 'Next.js-minded marketing shells + app cores',
      paragraphs: [
        'Next.js development services matter when SEO and content velocity sit beside a product app. We apply Next.js-style patterns for marketing shells when they help discovery, while keeping authenticated product areas maintainable in React.',
      ],
    },
    {
      title: 'Full stack and MERN stack development',
      paragraphs: [
        'Hire full stack developer and MERN stack development intents map to the same commercial need: one pod that can ship UI and API together. MongoDB or Postgres depends on your data shape; Node.js powers the backend either way.',
      ],
      bullets: [
        'MERN and adjacent React + Node stacks',
        'Auth, roles, billing hooks and admin tools',
        'SaaS MVP paths with multi-tenant patterns when needed',
        'Dedicated or project-based engagement models',
      ],
    },
  ],
}

/** Per-service depth: answer-first intro, deliverables, FAQs, related services and blog links. */
export const serviceDepth = {
  "custom-software": {
    "answer": "Custom software development builds business systems, such as ERP-lite tools, CRMs, customer portals and internal dashboards, around how your company works. It suits operations teams outgrowing spreadsheets or rigid SaaS. Work is split into phased modules with a timeline agreed after discovery. Growth packages start from $3,000; enterprise work is quoted.",
    "deliverables": [
      "Discovery and data model map",
      "Role-based web app with admin console",
      "Integrations with your existing tools via REST APIs",
      "Reporting dashboards",
      "Documentation and handover to your team",
      "Source code in your repositories"
    ],
    "faqs": [
      {
        "q": "What is custom software development?",
        "a": "It is software designed and built for one organisation's workflows, rather than a generic product you adapt. Typical examples are internal ERP-lite systems, CRMs, client portals and reporting tools."
      },
      {
        "q": "When should a business build custom software instead of buying SaaS?",
        "a": "Build when off-the-shelf tools force manual workarounds, when licence costs grow with every user, or when your process is a competitive advantage. If a standard tool fits 90% of needs, buying is usually cheaper."
      },
      {
        "q": "How long does a custom software project take?",
        "a": "Timelines depend on scope. We split work into phases so the first module can go live early, and we agree the timeline in writing after discovery rather than quoting before we understand the workflows."
      },
      {
        "q": "How much does custom software development cost?",
        "a": "Growth-stage builds start from $3,000 in our packages, and enterprise partnerships are quoted per scope. Prices are in USD. Send us your workflows and we will give a directional estimate and phasing."
      },
      {
        "q": "Who owns the source code and data?",
        "a": "You do. Repositories, cloud accounts and the data model are kept in your organisation's accounts, and we hand over documentation so your team or another partner can maintain the system."
      },
      {
        "q": "Can you integrate with our existing systems?",
        "a": "Yes. We build integrations through APIs, webhooks and scheduled sync jobs. We first confirm which systems expose APIs and what data needs to flow in each direction."
      }
    ],
    "related": [
      "web-development",
      "cloud-devops",
      "cybersecurity"
    ],
    "blogs": [
      "how-to-choose-a-custom-software-development-company-2026",
      "software-development-company-usa-2026",
      "usa-vs-offshore-software-development"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  },
  "web-development": {
    "answer": "Web development builds custom web applications, SaaS products and portals with React, Node.js and MongoDB or PostgreSQL. It suits startups and operators who need logins, billing or admin tools beyond a brochure site. Scope is agreed in milestones with staging demos. Growth packages start from $3,000; simple marketing sites from $500.",
    "deliverables": [
      "Product discovery and user flows",
      "React front end with responsive design",
      "Node.js / Express API and database schema",
      "Authentication, roles and billing where needed",
      "Staging environment with demos every sprint",
      "Repos and cloud accounts in your name"
    ],
    "faqs": [
      {
        "q": "What is a web development company?",
        "a": "A web development company designs, builds and maintains websites and web applications. Shansofts builds custom React and Node.js applications, SaaS MVPs and business portals for clients in the USA, UK, Australia and Europe."
      },
      {
        "q": "Should I hire a web developer or an agency?",
        "a": "A single freelancer suits small, well-defined work. A team suits products that need design, backend, QA and ongoing releases. We can provide a small pod so one accountable partner covers those roles."
      },
      {
        "q": "How do I hire React developers for a project?",
        "a": "Start with a written brief, then choose between a fixed-scope build and dedicated capacity by the sprint. Ask for a sample of code, a staging demo process and clear ownership of repositories before you sign."
      },
      {
        "q": "How long does it take to build a SaaS MVP?",
        "a": "It depends on the number of user roles, integrations and payment flows. We scope a minimum viable release in milestones, so you see a working version in staging early and can cut scope before it grows."
      },
      {
        "q": "How much does web development cost?",
        "a": "Simple marketing sites start from $500 in our Starter Build package. Custom web applications start from $3,000 in the Growth package, and larger builds are quoted after discovery. All prices are in USD."
      },
      {
        "q": "Do you build on MERN or Next.js?",
        "a": "Our default is React for the interface with Node.js APIs. We use Next.js-style patterns when search visibility matters for marketing pages, and MongoDB or PostgreSQL depending on your data shape."
      },
      {
        "q": "Who owns the code after launch?",
        "a": "You do. Source code, hosting and third-party accounts stay in your organisation, and we deliver documentation so you can move to another partner if needed."
      }
    ],
    "related": [
      "custom-software",
      "mobile-app-development",
      "ui-ux-design",
      "ecommerce"
    ],
    "blogs": [
      "how-to-hire-web-developer-usa",
      "website-development-cost-usa",
      "hire-remote-mern-team-usa",
      "saas-mvp-cost-timeline-2026"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  },
  "mobile-app-development": {
    "answer": "Mobile app development builds iOS and Android apps from one codebase, usually with React Native or Flutter. It suits businesses that need an app in both stores without two separate teams. A first release is scoped as an MVP with milestone demos, then submitted to the App Store and Google Play. MVPs start within Growth packages from $3,000.",
    "deliverables": [
      "Mobile UX and clickable prototype",
      "React Native or Flutter app for iOS and Android",
      "Push notifications, payments and offline handling",
      "Backend APIs and admin tools",
      "App Store and Google Play submission support",
      "Release and maintenance plan"
    ],
    "faqs": [
      {
        "q": "What is mobile app development?",
        "a": "Mobile app development is building software for phones and tablets, either native (Swift or Kotlin) or cross-platform (React Native or Flutter). Cross-platform builds share most of the code across iOS and Android."
      },
      {
        "q": "React Native or Flutter: which should I choose?",
        "a": "React Native suits teams already working in React and JavaScript. Flutter suits designs with heavy custom UI. We recommend one after reviewing your features, team skills and hardware needs, not by default."
      },
      {
        "q": "How much does it cost to build a mobile app?",
        "a": "An MVP for one platform or both usually starts in the Growth package from $3,000, with scope confirmed after discovery. Price rises with integrations, payments, offline sync and admin features. All prices are in USD."
      },
      {
        "q": "Do you publish apps to the App Store and Google Play?",
        "a": "Yes. We prepare builds, store listings and review notes, and support submission. Developer account fees and ownership stay with your company."
      },
      {
        "q": "Can you add an app to an existing web product?",
        "a": "Yes. Most apps reuse your existing APIs and authentication, so the mobile release is an additional client rather than a rebuild of the backend."
      },
      {
        "q": "How do you handle app updates after launch?",
        "a": "We offer maintenance retainers for OS updates, bug fixes and new releases, or your team can take over with the documentation and build pipeline we provide."
      }
    ],
    "related": [
      "web-development",
      "ui-ux-design",
      "custom-software"
    ],
    "blogs": [
      "react-native-vs-flutter-2026",
      "mobile-app-development-cost-usa-vs-uae"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  },
  "cloud-devops": {
    "answer": "Cloud and DevOps services set up and run the infrastructure behind your software: AWS, Azure or GCP accounts, CI/CD pipelines, containers, access controls, monitoring and cost controls. They suit teams with risky releases or a cloud bill growing without a clear cause. Work starts with an audit, then phased changes and runbooks. Cost is quoted per environment after the audit.",
    "deliverables": [
      "Cloud environment audit and risk list",
      "CI/CD pipelines with staging and production separation",
      "Docker containers and deployment configuration",
      "IAM hardening and secrets management",
      "Monitoring, alerting and budget alarms",
      "Runbooks and handover documentation"
    ],
    "faqs": [
      {
        "q": "What is DevOps consulting?",
        "a": "DevOps consulting improves how software is built, tested and released, and how the cloud infrastructure behind it is run. It covers pipelines, environments, access control, monitoring and cost."
      },
      {
        "q": "Do you work with AWS, Azure and GCP?",
        "a": "Yes. We deliver cloud DevOps on AWS, Azure and GCP. We build on whichever accounts your organisation already owns."
      },
      {
        "q": "What is involved in an AWS cloud migration?",
        "a": "We inventory your systems, map dependencies, choose a migration pattern, move in phases and verify each cut-over with rollback plans. Read our AWS migration checklist for USA SMBs as a starting point."
      },
      {
        "q": "How much does DevOps consulting cost?",
        "a": "Cloud audits and pipeline setup are quoted by scope. Ongoing support is usually a monthly retainer. We do not publish a fixed price because environments vary widely in size and risk."
      },
      {
        "q": "Will we own the infrastructure and access?",
        "a": "Yes. Cloud accounts, repositories and infrastructure code are created in your organisation, with admin access held by your team."
      },
      {
        "q": "Can you reduce our cloud costs?",
        "a": "We identify unused resources, right-size instances, set budget alerts and review storage and data-transfer charges. Savings depend on your current usage, so we measure before promising a figure."
      },
      {
        "q": "Do you provide 24/7 monitoring?",
        "a": "Monitoring and alerting are set up as part of the engagement. Whether you need out-of-hours response is an agreed service level, and we scope it per client."
      }
    ],
    "related": [
      "custom-software",
      "cybersecurity",
      "ai-solutions"
    ],
    "blogs": [
      "cloud-devops-checklist-for-growing-companies",
      "aws-cloud-migration-checklist-usa-smb"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  },
  "ai-solutions": {
    "answer": "AI software development builds practical features into products or workflows: LLM assistants, document extraction, classification and AI agents that act on your systems. It suits teams that want measurable time savings rather than a demo. We add evaluation sets, logging and access control before launch. Pilots start within Growth packages from $3,000; larger programmes are quoted.",
    "deliverables": [
      "Use-case review and ROI criteria",
      "LLM feature or agent integrated with your APIs",
      "Evaluation harness and test set",
      "Logging, cost tracking and access control",
      "Human review step for high-risk outputs",
      "Runbook for monitoring model behaviour"
    ],
    "faqs": [
      {
        "q": "What is an AI software development company?",
        "a": "It is a software company that designs, builds and operates AI features inside real products, such as assistants, extraction pipelines and automations, with testing and governance around them."
      },
      {
        "q": "What is an AI agent?",
        "a": "An AI agent is software that uses a language model to plan steps and call tools, such as looking up records or creating tickets. Agents need strict permissions and logging, which we build in from the start."
      },
      {
        "q": "How do you measure whether an AI feature works?",
        "a": "We define success metrics before building, such as accuracy on a labelled set, time saved per task or error rate. An evaluation harness reruns those tests on every change."
      },
      {
        "q": "How much does AI development cost?",
        "a": "A focused pilot usually starts within the Growth package from $3,000. Ongoing model usage costs depend on volume and are estimated during discovery. All prices are in USD."
      },
      {
        "q": "Do you train our own AI models?",
        "a": "Most business features use hosted LLM APIs with retrieval over your data, which is faster and cheaper to start with. Custom model training is considered only when the evaluation results justify it."
      },
      {
        "q": "How do you protect our data when using LLM APIs?",
        "a": "We limit what data is sent, apply access controls, log requests for audit, and review provider data-processing terms with you. For UK and EU clients we factor in UK GDPR and GDPR requirements."
      },
      {
        "q": "Can AI be added to existing software?",
        "a": "Yes. Most projects add a feature alongside your current app through APIs, rather than replacing it. We start with the workflow that has the clearest measurable cost."
      }
    ],
    "related": [
      "custom-software",
      "web-development",
      "cybersecurity"
    ],
    "blogs": [
      "ai-features-that-actually-roi-for-business-apps",
      "secure-ai-coding-agents-in-your-sdlc"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  },
  "ecommerce": {
    "answer": "Ecommerce development builds custom storefronts, headless front ends and integrations with Stripe, Shopify, inventory and order systems. It suits sellers whose theme or platform limits checkout, catalogue structure or operations. Projects start with a checkout and data audit, then phased builds with staging. Custom storefronts start within Growth packages from $3,000.",
    "deliverables": [
      "Storefront or headless front end",
      "Stripe or Shopify payment and checkout integration",
      "Inventory and order-sync integration",
      "Product and catalogue data model",
      "Analytics and conversion event tracking",
      "Admin tools for your operations team"
    ],
    "faqs": [
      {
        "q": "What is headless commerce?",
        "a": "Headless commerce separates the storefront (the front end customers see) from the commerce back end that handles products, orders and payments. It lets you build a custom front end while keeping a proven commerce engine."
      },
      {
        "q": "Should I choose Shopify or a custom build?",
        "a": "Shopify suits most standard stores and is quicker to launch. A custom or headless build suits unusual catalogues, complex pricing or heavy integrations. We advise honestly, and we do build on Shopify APIs when it is the right choice."
      },
      {
        "q": "How long does an ecommerce build take?",
        "a": "It depends on catalogue size, integrations and design. We scope a first release in phases and agree timelines in writing after reviewing your current checkout and data."
      },
      {
        "q": "How much does ecommerce development cost?",
        "a": "Custom storefronts start within the Growth package from $3,000. Larger catalogues and integrations are quoted per scope. Prices are in USD."
      },
      {
        "q": "Can you integrate with our ERP or inventory system?",
        "a": "Yes, if it exposes an API, webhook or export. We first confirm the data fields and sync frequency for products, stock levels and orders."
      },
      {
        "q": "Do you support international selling?",
        "a": "We can build multi-currency pricing, tax settings and region-specific shipping rules. Tax and legal rules are confirmed with your accountant for each market you sell into."
      }
    ],
    "related": [
      "web-development",
      "custom-software",
      "ui-ux-design"
    ],
    "blogs": [
      "saas-startup-tech-stack-costs-usa",
      "website-development-cost-usa"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  },
  "ui-ux-design": {
    "answer": "UI UX design covers user research, wireframes, clickable prototypes and design systems for web and mobile products. It suits founders validating a product and teams whose engineers need clear, buildable specifications. Design starts with a short research sprint and prototype review before handover. Product design is quoted by scope; packages from $500 cover simple sites only.",
    "deliverables": [
      "User research summary and journey maps",
      "Wireframes and clickable prototype",
      "Design system with components and tokens",
      "Accessibility checks (contrast, focus, labels)",
      "Developer handoff specifications",
      "Usability test notes"
    ],
    "faqs": [
      {
        "q": "What is UI UX design?",
        "a": "UI is the visual and interactive design of screens. UX is how the product works for the user, including flows, content and research. Good product design covers both."
      },
      {
        "q": "Do you design for existing products or new ones?",
        "a": "Both. For new products we start with flows and a prototype, and for existing products we audit analytics, support tickets and screens before proposing changes."
      },
      {
        "q": "How long does product design take?",
        "a": "A focused flow or onboarding redesign can move quickly, while a full product design system takes longer. We agree the milestones and review points during scoping."
      },
      {
        "q": "How much does UI UX design cost?",
        "a": "Design is priced by scope, usually as a fixed sprint or as part of a build. Our packages start from $500 for simple sites, and product design is quoted after a short brief. Prices are in USD."
      },
      {
        "q": "Will designs be easy for developers to build?",
        "a": "Yes. We design with reusable components, spacing and colour tokens, and annotated states so engineers can build directly from the files."
      },
      {
        "q": "Do you design accessible interfaces?",
        "a": "We check colour contrast, keyboard navigation, focus states and labels against WCAG guidelines. Formal accessibility certification is a separate audit that we can point you to."
      }
    ],
    "related": [
      "web-development",
      "mobile-app-development",
      "ecommerce"
    ],
    "blogs": [
      "saas-mvp-cost-timeline-2026",
      "how-to-choose-a-custom-software-development-company-2026"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  },
  "cybersecurity": {
    "answer": "Software QA and security testing covers automated test suites, security reviews, access-control checks and release gates for custom software and SaaS. It suits teams that must answer customer questions about reliability and data protection before launch. Testing runs inside the delivery pipeline and is reviewed at each milestone. It is usually quoted per application, added to a build.",
    "deliverables": [
      "Automated test suite (unit, API and end-to-end)",
      "CI checks that block unsafe releases",
      "Security review of authentication and access control",
      "Dependency and secrets scanning",
      "Test and security report with prioritised fixes",
      "Runbook for ongoing regression testing"
    ],
    "faqs": [
      {
        "q": "What is software QA?",
        "a": "Software quality assurance is the process of testing software before release, including automated tests, manual exploratory checks and performance review, so defects are found before customers see them."
      },
      {
        "q": "What is the difference between QA and penetration testing?",
        "a": "QA checks that software behaves correctly. Penetration testing tries to break security. We cover common security checks in delivery, and recommend an independent penetration test for high-risk systems."
      },
      {
        "q": "Do you provide formal penetration testing?",
        "a": "We run security reviews and automated scans as part of delivery. For a formal penetration test with a certified report, we recommend an independent specialist, and we can prepare your application for it."
      },
      {
        "q": "How much do QA and security services cost?",
        "a": "QA is usually scoped per application and added to a build or retainer. We quote after reviewing the codebase and release process. Prices are in USD."
      },
      {
        "q": "Can you add tests to an existing codebase?",
        "a": "Yes. We start with the most business-critical flows, add tests in the CI pipeline, and expand coverage each sprint rather than stopping delivery to write everything at once."
      },
      {
        "q": "Do you help with compliance requirements?",
        "a": "We help with the technical controls that compliance frameworks ask about, such as access reviews, logging and change control. Certification itself depends on an accredited auditor."
      }
    ],
    "related": [
      "custom-software",
      "ai-solutions",
      "cloud-devops"
    ],
    "blogs": [
      "secure-ai-coding-agents-in-your-sdlc",
      "cloud-devops-checklist-for-growing-companies"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  },
  "wordpress": {
    "answer": "WordPress development builds business websites with custom themes, Elementor layouts, service and location pages, and enquiry or booking forms. It suits service businesses that want to edit content without a fragile plugin stack. Projects start with a sitemap and content plan, then a staged build with review. Starter builds start from $500; larger sites are quoted.",
    "deliverables": [
      "Sitemap and content structure",
      "Custom theme or Elementor page templates",
      "Service and location pages with SEO fields",
      "Enquiry and booking forms with spam protection",
      "Performance and mobile testing",
      "Training and handover for your editors"
    ],
    "faqs": [
      {
        "q": "What is a WordPress development company?",
        "a": "It is a company that designs and builds custom WordPress sites, themes and integrations, rather than only installing templates. Shansofts builds custom WordPress and Elementor sites for businesses in the USA, UK, Australia and Europe."
      },
      {
        "q": "Is WordPress good for SEO?",
        "a": "WordPress can be search-friendly when the theme is clean, pages load quickly, titles and descriptions are set, and the site has a clear structure. We build those basics in from the start."
      },
      {
        "q": "How much does a WordPress website cost?",
        "a": "Starter business sites start from $500 in our Starter Build package. Larger sites, custom themes and redesigns are quoted after a brief. Prices are in USD."
      },
      {
        "q": "Can you redesign or rebuild an existing WordPress site?",
        "a": "Yes. We audit the current site, keep the URLs and content that perform, and rebuild the templates and plugins that are slow or fragile."
      },
      {
        "q": "Will I be able to update the site myself?",
        "a": "That is the aim. We build editable templates and provide training, so your team can update text, images and pages without developer help."
      },
      {
        "q": "WordPress or a custom web app: which do I need?",
        "a": "WordPress suits marketing sites, service pages and content. Choose a custom React and Node.js app when you need user accounts, complex workflows or a SaaS product."
      }
    ],
    "related": [
      "web-development",
      "ui-ux-design",
      "ecommerce"
    ],
    "blogs": [
      "website-development-cost-usa",
      "how-to-hire-web-developer-usa"
    ],
    "markets": [
      "/usa",
      "/uk",
      "/australia",
      "/europe"
    ]
  }
}
