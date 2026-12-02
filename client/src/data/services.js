import {
  FiCode,
  FiSmartphone,
  FiCloud,
  FiCpu,
  FiShoppingCart,
  FiLayout,
  FiDatabase,
  FiShield,
} from 'react-icons/fi'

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
      'hire MERN stack developers',
      'hire React developers',
      'SaaS development',
      'custom web application development',
      'web development company',
    ],
    outcomes: ['Production MVP in weeks', 'Maintainable TypeScript/JS codebase', 'SEO-ready marketing + app shells'],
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
      'Ecommerce development company services: custom storefronts, headless commerce, Stripe/Shopify integrations, inventory and checkout optimization for USA, UAE and Pakistan sellers who need more than a theme.',
    features: ['Headless commerce', 'Payment integrations', 'Inventory systems', 'Checkout optimization'],
    keywords: [
      'ecommerce development company',
      'ecommerce website development UAE',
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
      'UI UX design agency partnership for wireframes, prototypes and design systems that map cleanly to React and mobile components — including bilingual-ready layouts for UAE products.',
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
]
