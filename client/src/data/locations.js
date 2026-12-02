export const locations = {
  usa: {
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    path: '/usa',
    headline: 'Software Development Company for USA Businesses',
    title: 'Software Development Company USA',
    description:
      'Shansofts builds custom software, SaaS, mobile apps and AI solutions for USA startups and enterprises — clear English communication, US-friendly timezones and production-ready delivery.',
    keywords:
      'software development company USA, hire software developers USA, custom software development United States, SaaS development company USA, mobile app developers USA, IT consulting USA',
    heroSub:
      'Partner with a remote-first engineering team that ships reliable products for American startups, SMBs and scale-ups — from MVP to enterprise platforms.',
    cities: ['New York', 'San Francisco', 'Austin', 'Chicago', 'Seattle', 'Boston', 'Los Angeles', 'Miami'],
    industries: ['SaaS & Startups', 'Fintech', 'Healthcare IT', 'E-commerce', 'Logistics', 'Real Estate Tech'],
    services: [
      'Custom software & SaaS platforms',
      'Web apps (React / Node / MERN)',
      'iOS & Android mobile apps',
      'Cloud & DevOps on AWS',
      'AI features with measurable ROI',
      'Product design & UI/UX',
    ],
    why: [
      {
        title: 'US-friendly delivery',
        text: 'Overlap with EST/PST hours, clear written updates, and sprint demos that keep stakeholders aligned.',
      },
      {
        title: 'Startup to scale-up ready',
        text: 'From seed-stage MVPs to multi-tenant SaaS — architecture that won’t force a rewrite at Series A.',
      },
      {
        title: 'Transparent commercial models',
        text: 'Fixed-scope builds or dedicated teams with milestone billing — no surprise invoices.',
      },
      {
        title: 'Security-minded engineering',
        text: 'CI checks, least-privilege cloud access and review gates so AI-assisted speed never skips quality.',
      },
    ],
    faqs: [
      {
        q: 'Do you work with US startups and enterprises?',
        a: 'Yes. We partner with founders, product teams and IT leaders across the United States on custom software, SaaS and mobile products.',
      },
      {
        q: 'Can you work in US time zones?',
        a: 'We schedule core collaboration windows that overlap with EST and PST, plus async updates so progress never depends on a single meeting.',
      },
      {
        q: 'Who owns the code and cloud accounts?',
        a: 'You do. Source code, repositories and cloud ownership stay with your company from day one.',
      },
      {
        q: 'How fast can we start?',
        a: 'Most USA projects kick off within 1–2 weeks after discovery and a clear statement of work.',
      },
    ],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
  },
  uae: {
    slug: 'uae',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    path: '/uae',
    headline: 'Software Development Company in UAE & Dubai',
    title: 'Software Development Company UAE & Dubai',
    description:
      'Shansofts delivers custom software, web apps, mobile apps and cloud solutions for UAE and Dubai businesses — English-first delivery, Gulf-friendly hours and enterprise-ready quality.',
    keywords:
      'software development company UAE, software company Dubai, hire developers Dubai, custom software Dubai, mobile app development UAE, IT consulting Dubai, SaaS development UAE',
    heroSub:
      'Build digital products for Dubai, Abu Dhabi and the wider UAE market with a team that understands speed, quality and business outcomes.',
    cities: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah'],
    industries: ['Fintech & Payments', 'Real Estate', 'Logistics', 'Hospitality', 'Healthcare', 'Government-adjacent digital'],
    services: [
      'Custom business software & portals',
      'Customer-facing web platforms',
      'Mobile apps for iOS & Android',
      'Cloud infrastructure & DevOps',
      'AI assistants and automation',
      'UI/UX for bilingual products',
    ],
    why: [
      {
        title: 'Gulf business hours overlap',
        text: 'Collaboration windows that fit UAE working days, plus fast written follow-ups between calls.',
      },
      {
        title: 'Market-ready product craft',
        text: 'Clean UX, performance and reliability for customers who expect premium digital experiences in Dubai.',
      },
      {
        title: 'From MVP to enterprise',
        text: 'Whether you need a pilot app or a multi-role operations platform, we scope for outcomes — not feature bloat.',
      },
      {
        title: 'Secure delivery practices',
        text: 'Staging environments, access control and documented handovers so your internal teams stay in control.',
      },
    ],
    faqs: [
      {
        q: 'Do you serve clients in Dubai and Abu Dhabi?',
        a: 'Yes. We work with UAE startups, SMEs and established companies that need custom software, mobile apps and cloud platforms.',
      },
      {
        q: 'Can you support English-first projects?',
        a: 'All delivery, documentation and stakeholder communication are English-first, which fits most UAE tech and corporate teams.',
      },
      {
        q: 'Do you build fintech or regulated-facing products?',
        a: 'We can engineer secure product layers and audit-friendly workflows. Final regulatory approval remains with your licensed advisors and compliance team.',
      },
      {
        q: 'How do engagements typically start?',
        a: 'A discovery call, scoped proposal and kickoff — usually within days, not months.',
      },
    ],
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80',
  },
}

export const locationList = Object.values(locations)

export function getLocation(slug) {
  return locations[slug] || null
}
