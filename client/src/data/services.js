import {
  FiCode,
  FiSmartphone,
  FiCloud,
  FiCpu,
  FiShoppingCart,
  FiLayout,
  FiDatabase,
  FiShield,
  FiEdit3,
} from 'react-icons/fi'
import { serviceLandings, webDevelopmentLandingExtra } from './serviceLandings'

export const services = [
  {
    slug: 'custom-software',
    icon: FiDatabase,
    title: 'Custom Software Development',
    short: 'Bespoke ERP, CRM and workflow software that matches how your business runs.',
    description:
      'Custom software development company services for teams outgrowing spreadsheets and rigid SaaS. We design ERP-lite systems, CRMs, portals and internal tools around your exact workflows — with integrations, roles and reporting that help you close operational gaps fast.',
    features: ['ERP & CRM builds', 'Dashboards & BI', 'System integrations', 'Legacy modernization'],
    keywords: [
      'custom software development company',
      'enterprise software solutions',
      'bespoke software development',
      'ERP CRM custom development',
    ],
    outcomes: ['Replace manual processes', 'Own your data model', 'Ship phased modules with ROI proof'],
  },
  {
    slug: 'web-development',
    icon: FiCode,
    title: 'Web & MERN Development',
    short: 'Hire React and Node talent for SaaS platforms, portals and high-performance web apps.',
    description:
      'Web development company delivery using React, Node.js, Express and MongoDB/Postgres. Ideal if you need to hire MERN stack developers, launch a SaaS MVP, or scale a custom web application with auth, billing, APIs and admin tools.',
    features: ['MERN / React apps', 'SaaS MVP builds', 'API development', 'Performance & SEO'],
    keywords: [
      'web development company',
      'web development services',
      'hire web developer',
      'custom web development',
      'hire React developers',
      'hire MERN stack developers',
      'custom web application development',
      'SaaS development',
    ],
    outcomes: [
      'Production MVP with staging demos',
      'Maintainable TypeScript/JS codebase',
      'SEO-ready marketing + app shells',
      'IP and repos in your accounts',
    ],
    landing: {
      eyebrow: 'Web development services',
      h1: 'Web Development Company for Custom Apps, React & MERN',
      subtitle:
        'Hire a web development partner for SaaS, portals and business websites — React, Node.js and full-stack delivery with clear milestones.',
      seoTitle: 'Web Development Company: React & MERN Apps',
      seoDescription:
        'Web development company for USA, UK, Australia and Europe: React, Node.js and MERN web apps, SaaS MVPs and portals with milestones, written scope and code you own.',
      intro: [
        'Looking for a web development company that ships more than a brochure site? Shansofts builds custom web applications, SaaS products and high-performance business websites with React, Node.js and modern full-stack practices — so founders and operators in the USA, UK, Australia and Europe get working software, not endless tickets.',
        'Whether you need to hire a web developer for a defined build, stand up a remote MERN pod, or modernize a legacy front end, we start with outcomes: users, workflows, launch criteria and ownership of the codebase in your accounts.',
      ],
      idealFor: [
        'Startups and SMBs in the USA, UK, Australia and Europe that need a custom web app or SaaS MVP',
        'Teams hiring React / Node talent without building a full in-house squad yet',
        'Companies replacing template sites with product-grade web applications',
        'Product owners who want time-zone overlap with their market and written scope',
      ],
      processTitle: 'Web development process',
      process: [
        {
          title: 'Product discovery',
          text: 'Map users, must-have flows, integrations and SEO/marketing needs before estimating sprints.',
        },
        {
          title: 'Architecture & UX',
          text: 'Agree on stack (React/Next patterns, APIs, data model) and clickable UX for critical paths.',
        },
        {
          title: 'Sprint delivery',
          text: 'Ship to staging every cycle with demos, QA notes and backlog transparency in your tools.',
        },
        {
          title: 'Launch & iterate',
          text: 'Production release, analytics hooks, docs and optional dedicated support for the next roadmap.',
        },
      ],
      sections: [
        {
          title: 'Custom web development vs website builders',
          paragraphs: [
            'Website builders are fine for simple brochure pages. Custom web development is the right path when you need authentication, roles, billing, admin tools, complex forms, integrations or a product that will grow with your business.',
            'As a web development agency partner, we help you decide what belongs in a marketing site versus a true web application — so you do not overbuild a landing page or underbuild a SaaS.',
          ],
          bullets: [
            'Marketing sites with performance and SEO in mind',
            'Authenticated portals and dashboards',
            'SaaS MVPs with subscriptions and multi-tenant patterns',
            'API backends and admin tooling your ops team can run',
          ],
        },
        {
          title: 'React, Next.js and MERN delivery',
          paragraphs: [
            'Most engagements center on React for the UI and Node.js for APIs, with MongoDB or Postgres depending on data shape. When SEO and content velocity matter, we apply Next.js-style patterns for the marketing shell while keeping the product app maintainable.',
            'You can hire React developers or a full MERN stack team through Shansofts without losing visibility — pull requests, staging URLs and milestone demos stay in your world.',
          ],
        },
        {
          title: 'What international buyers should expect',
          paragraphs: [
            'Buyers comparing web development services across the USA, UK, Australia and Europe usually care about communication quality, timezone overlap, IP ownership and total cost of ownership — not just the lowest hourly rate. We document assumptions, keep cloud and Git ownership with you, and price against milestones you can demo.',
          ],
          bullets: [
            'English-first collaboration with overlap for your local business hours',
            'Repositories and cloud accounts under your organization',
            'Written definition of done that includes testing and staging',
            'Clear path from first conversation to production launch',
          ],
        },
        ...webDevelopmentLandingExtra.sectionsAppend,
      ],
      tech: ['React', 'Next.js patterns', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'TypeScript', 'REST APIs', 'Stripe', 'Azure'],
      engagement: [
        'Fixed-scope website or MVP builds',
        'Hire React / full-stack capacity by the sprint',
        'Dedicated remote pod for ongoing product work',
        'Post-launch maintenance retainers',
      ],
      relatedProjectSlugs: ['cpanel-for-less', 'paul-danziger', 'moneda-capital-group', 'oneup-dashboard', 'hiresync'],
      ctaTitle: 'Need a custom website or web application?',
      ctaBody:
        'Tell us what you want to ship. We will recommend a realistic stack, timeline and engagement model — freelance-style flexibility with agency-grade process.',
      faqs: [
        {
          q: 'Do you offer web development services for companies outside the US?',
          a: 'Yes. Shansofts delivers web development services for startups and SMBs in the USA, UK, Australia and Europe, with English-first communication, overlap with your business hours and production-ready React/Node delivery.',
        },
        {
          q: 'Can I hire a dedicated web developer or a small team?',
          a: 'Yes. Engagements range from focused project builds to dedicated React/Node capacity. We scope either model after a short discovery so you are not paying for unused seats.',
        },
        {
          q: 'Can I hire a React or Next.js developer through this service?',
          a: 'Yes. React is our primary UI stack. Next.js-style patterns are used when SEO and content velocity matter for marketing shells alongside the product app.',
        },
        {
          q: 'Do you provide full stack and MERN stack development?',
          a: 'Yes. Full-stack React + Node delivery (MERN and Postgres variants) is the default for SaaS MVPs, portals and custom web applications.',
        },
        {
          q: 'What technologies do you use for custom web development?',
          a: 'Primarily React, Node.js, Express and MongoDB or Postgres. We integrate Stripe, auth providers and your existing tools, with TypeScript where it reduces risk.',
        },
        {
          q: 'Who owns the code and infrastructure?',
          a: 'You do. Source code lives in your repositories and cloud accounts. We deliver documentation so your team — or a future partner — can maintain the product.',
        },
        {
          q: 'How much does web development cost in the USA?',
          a: 'Budgets vary by scope and seniority. We price against milestones you can demo rather than opaque hourly totals. Share your brief for a directional estimate — we do not publish fake average prices.',
        },
      ],
    },
  },
  {
    slug: 'mobile-app-development',
    icon: FiSmartphone,
    title: 'Mobile App Development',
    short: 'React Native & Flutter apps ready for App Store and Google Play.',
    description:
      'React Native development services and Flutter builds for iOS and Android from one codebase. We cover UX, push notifications, payments, offline patterns and store submission — positioned for buyers comparing a mobile app development company on timeline and quality.',
    features: ['React Native & Flutter', 'iOS & Android', 'Offline-first', 'App Store deployment'],
    keywords: [
      'React Native development services',
      'mobile app development company',
      'hire React Native developers',
      'Flutter app development',
    ],
    outcomes: ['Cross-platform speed', 'Store-ready releases', 'Shared design system with web'],
  },
  {
    slug: 'cloud-devops',
    icon: FiCloud,
    title: 'Cloud & DevOps',
    short: 'AWS DevOps, CI/CD and secure environments that keep shipping safe.',
    description:
      'Cloud DevOps services on AWS, Azure and GCP — pipelines, containers, staging/prod separation, IAM hardening, budgets and monitoring. Built for teams that need AWS DevOps consulting without hiring a full platform squad on day one.',
    features: ['AWS / Azure / GCP', 'Docker & Kubernetes', 'CI/CD pipelines', 'Monitoring & scaling'],
    keywords: ['cloud DevOps services', 'AWS DevOps consulting', 'CI/CD services', 'cloud migration'],
    outcomes: ['Faster, safer releases', 'Lower cloud waste', 'Documented runbooks'],
  },
  {
    slug: 'ai-solutions',
    icon: FiCpu,
    title: 'AI Software & Automation',
    short: 'Practical LLM features, copilots and automation with measurable ROI.',
    description:
      'AI software development company work that attaches to real workflows — assistants, document extraction, classification and routing. We add evaluation, logging and access control so AI ships as a product feature, not a demo.',
    features: ['LLM integrations', 'Copilots & assistants', 'Document AI', 'Process automation'],
    keywords: ['AI software development company', 'LLM integration', 'AI automation services', 'chatbot development'],
    outcomes: ['Minutes saved per ticket', 'Fewer manual reviews', 'Governed AI in production'],
  },
  {
    slug: 'ecommerce',
    icon: FiShoppingCart,
    title: 'Ecommerce Development',
    short: 'Stores and headless commerce optimized for conversion and operations.',
    description:
      'Ecommerce development company services: custom storefronts, headless commerce, Stripe/Shopify integrations, inventory and checkout optimization for online sellers in the USA, UK, Australia and Europe who need more than a theme.',
    features: ['Headless commerce', 'Payment integrations', 'Inventory systems', 'Checkout optimization'],
    keywords: [
      'ecommerce development company',
      'Shopify development agency',
      'headless commerce development',
    ],
    outcomes: ['Faster checkout', 'Ops visibility', 'Scalable catalog architecture'],
  },
  {
    slug: 'ui-ux-design',
    icon: FiLayout,
    title: 'UI/UX Product Design',
    short: 'Research-led interfaces that convert users and unblock engineering.',
    description:
      'UI UX design agency partnership for wireframes, prototypes and design systems that map cleanly to React and mobile components — including layouts ready for multilingual and multi-currency products.',
    features: ['User research', 'Wireframing & prototyping', 'Design systems', 'Accessibility'],
    keywords: ['UI UX design agency', 'product design services', 'SaaS UI design'],
    outcomes: ['Clearer user flows', 'Fewer redesign loops', 'Dev-ready specs'],
  },
  {
    slug: 'cybersecurity',
    icon: FiShield,
    title: 'Security & QA',
    short: 'Testing, audits and secure defaults before you launch to customers.',
    description:
      'Automated testing, security reviews and QA gates for custom software and SaaS releases. Protect launches when buyers ask about reliability, access control and compliance-minded delivery.',
    features: ['Automated testing', 'Security audits', 'Penetration testing', 'Compliance-minded QA'],
    keywords: ['software QA services', 'application security testing', 'secure SDLC'],
    outcomes: ['Fewer production defects', 'Safer releases', 'Audit-friendly trails'],
  },
  {
    slug: 'wordpress',
    icon: FiEdit3,
    title: 'WordPress Development',
    short: 'Business WordPress websites with clear service pages, responsive design and easy content updates.',
    description:
      'WordPress development company services for service businesses that need professional sites with enquiry and booking-oriented pages — custom WordPress/Elementor builds you can maintain without a fragile plugin pile.',
    features: ['Custom WordPress sites', 'Elementor builds', 'Service & location pages', 'Conversion-focused CTAs'],
    keywords: [
      'WordPress development company',
      'WordPress development services',
      'hire WordPress developer',
      'custom WordPress development',
    ],
    outcomes: ['Editable marketing site', 'Mobile-responsive layouts', 'Clear paths to contact or booking'],
  },
]

function mergeLanding(slug, inlineLanding) {
  const shared = serviceLandings[slug]
  if (!inlineLanding && !shared) return undefined
  if (!shared) return inlineLanding
  if (!inlineLanding) return { ...shared }
  return {
    ...shared,
    ...inlineLanding,
    intro: inlineLanding.intro || shared.intro,
    idealFor: inlineLanding.idealFor || shared.idealFor,
    process: inlineLanding.process || shared.process,
    sections: inlineLanding.sections || shared.sections,
    faqs: inlineLanding.faqs || shared.faqs,
    tech: inlineLanding.tech || shared.tech,
    engagement: inlineLanding.engagement || shared.engagement,
    relatedProjectSlugs: inlineLanding.relatedProjectSlugs || shared.relatedProjectSlugs,
  }
}

export function getServiceBySlug(slug) {
  const service = services.find((s) => s.slug === slug)
  if (!service) return undefined
  const landing = mergeLanding(slug, service.landing)
  return landing ? { ...service, landing } : service
}

export function getAllServices() {
  return services.map((s) => getServiceBySlug(s.slug))
}
