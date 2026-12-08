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
    seoTitle: 'Custom Software Development Company | Workflows & Portals',
    seoDescription:
      'Custom software development for US businesses: ERP/CRM-lite tools, portals and dashboards with clear milestones, IP ownership and production-ready delivery.',
    intro: [
      'When spreadsheets and mismatched SaaS tools slow your team down, custom software development is how you reclaim the workflow. Shansofts builds bespoke systems — portals, CRMs, ops tools and dashboards — scoped to the processes that create revenue or reduce risk for your business.',
      'US buyers comparing a custom software development company usually need phased delivery, clear ownership of data models, and integrations with tools they already use. We start with one high-value module, prove it in staging, then expand.',
    ],
    idealFor: [
      'Operators replacing spreadsheet chaos with role-based tools',
      'Companies that outgrew rigid SaaS but are not ready for a mega-ERP',
      'Product and IT leaders who need integrations, reporting and access control',
      'US teams that want English-first delivery and milestone demos',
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
        q: 'Can US companies hire you remotely for custom software?',
        a: 'Yes. We deliver with English-first communication, EST/PST-friendly overlap and weekly demos suitable for United States stakeholders.',
      },
    ],
  },

  'mobile-app-development': {
    eyebrow: 'Mobile app development',
    h1: 'Mobile App Development Company — React Native & Flutter',
    subtitle:
      'Cross-platform iOS and Android apps with shared design systems, store readiness and the same engineering bar as our web work.',
    seoTitle: 'Mobile App Development | React Native & Flutter',
    seoDescription:
      'Hire a mobile app development partner for React Native and Flutter apps — UX, payments, push, offline patterns and App Store / Google Play submission support.',
    intro: [
      'US product teams searching for a mobile app development company usually need one codebase that feels native, ships to both stores, and connects cleanly to existing APIs. Shansofts builds React Native and Flutter apps with that commercial reality in mind.',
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
    seoTitle: 'AWS DevOps Consulting | CI/CD & Cloud Services',
    seoDescription:
      'Cloud DevOps services on AWS, Azure and GCP: CI/CD pipelines, staging environments, IAM hardening, budgets and monitoring for growing product teams.',
    intro: [
      'Cloud DevOps services matter when releases are risky, environments are tribal knowledge, or cloud bills grow without clarity. Shansofts sets up pipelines, staging/prod separation and monitoring so US teams can ship with confidence.',
      'We pair infrastructure work with the apps we build — so DevOps is not a disconnected consulting deck.',
    ],
    idealFor: [
      'Teams without a full platform squad yet',
      'Products that need staging and safer releases',
      'US SMBs planning AWS migration or cleanup',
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
        a: 'AWS is common for our US clients, but we also work with Azure and GCP depending on where your accounts already live.',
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
    seoTitle: 'AI Software Development Company | LLM Features & Automation',
    seoDescription:
      'Practical AI software development: copilots, document extraction and workflow automation with evaluation gates, logging and secure access — not vanity demos.',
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
    seoTitle: 'Ecommerce Development Company | Custom Stores & Checkout',
    seoDescription:
      'Ecommerce website development for US and international sellers: custom storefronts, Stripe/Shopify integrations, inventory workflows and conversion-focused checkout.',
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
    seoTitle: 'UI UX Design Agency | SaaS & Product Interfaces',
    seoDescription:
      'UI/UX product design for business apps and SaaS: user flows, wireframes, prototypes and design systems engineered for React and mobile handoff.',
    intro: [
      'A UI UX design agency partner should unblock engineering — not create pretty screens that cannot be built. Shansofts designs flows, prototypes and systems that map to React and mobile components.',
      'For UAE and bilingual products we plan layouts that can expand to dual-language content without breaking structure.',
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
      'QA and application security for custom software and SaaS: automated tests, security reviews and compliance-minded release gates before you launch to customers.',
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
    seoTitle: 'WordPress Development Company | Business Websites',
    seoDescription:
      'Hire WordPress development services for business sites: custom themes/Elementor builds, service pages, booking-oriented content and responsive design. See live portfolio examples.',
    intro: [
      'WordPress development services still make sense for many US and international service businesses that need fast content updates, clear service pages and strong calls to action — without building a full custom app.',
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
        q: 'Do you hire out as a WordPress developer for US clients?',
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
        'When US companies search hire React developer or React development services, they usually need production UI, state management discipline and API integration — not a framework lecture. We staff React work inside a delivery process with staging demos and code review.',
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
