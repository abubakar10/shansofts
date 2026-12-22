import { blogPosts } from './blog'
import { services } from './services'

/** Primary markets (USA, UK, Australia, Europe) plus secondary UAE / Pakistan pages. */
export const marketHubs = [
  {
    to: '/usa',
    label: 'Software development company USA',
    blurb: 'Custom software, web and mobile for US businesses',
  },
  { to: '/uk', label: 'Software development company UK', blurb: 'UK-hours delivery and GDPR-ready builds' },
  { to: '/australia', label: 'Custom software development Australia', blurb: 'AEST overlap for Australian teams' },
  { to: '/europe', label: 'Software development company Europe', blurb: 'CET overlap and EU data protection' },
]

const secondaryMarketHubs = [
  { to: '/uae', label: 'Software development company UAE & Dubai', blurb: 'Secondary Gulf market page' },
  { to: '/pakistan', label: 'Software house Pakistan', blurb: 'Secondary delivery-team page' },
]

/** Keyword-rich hub links for sitewide internal linking (descriptive anchors). */
export const hubLinks = {
  core: [
    { to: '/services', label: 'Software development services', blurb: 'Custom software, web, mobile, cloud & AI' },
    { to: '/portfolio', label: 'Live project portfolio', blurb: 'SaaS, WordPress and web app projects' },
    { to: '/blog', label: 'Software buying guides', blurb: 'Guides for hiring and budgeting software teams' },
    { to: '/contact', label: 'Free project consultation', blurb: 'Tell us what you want to build' },
    { to: '/about', label: 'About Shansofts', blurb: 'How we deliver production-ready software' },
  ],
  markets: marketHubs,
  services: services.slice(0, 6).map((s) => ({
    to: `/services/${s.slug}`,
    label: s.title,
    blurb: s.short,
  })),
}

export const footerResources = [
  { to: '/usa', label: 'Software development company USA' },
  { to: '/uk', label: 'Software development company UK' },
  { to: '/australia', label: 'Custom software development Australia' },
  { to: '/europe', label: 'Software development company Europe' },
  { to: '/blog/how-to-hire-web-developer-usa', label: 'How to hire a web developer in the USA' },
  { to: '/blog/website-development-cost-usa', label: 'Website development cost in the USA' },
  { to: '/blog/software-development-company-usa-2026', label: 'Hire a software company in the USA' },
  { to: '/blog/how-to-choose-a-custom-software-development-company-2026', label: 'How to choose a software partner' },
  { to: '/services/custom-software', label: 'Custom software development' },
  { to: '/services/web-development', label: 'Web development company services' },
  { to: '/services/wordpress', label: 'WordPress development services' },
  { to: '/services/mobile-app-development', label: 'Mobile app development' },
  { to: '/portfolio', label: 'View live portfolio projects' },
]

/** Related hubs for a blog post based on category / keywords. */
export function getPostHubLinks(post, limit = 6) {
  if (!post) return hubLinks.core.slice(0, limit)
  const hay = `${post.category} ${(post.keywords || []).join(' ')} ${post.title} ${post.slug}`.toLowerCase()
  const links = []

  if (hay.includes('uk') || hay.includes('united kingdom') || hay.includes('london') || hay.includes('british')) {
    links.push({ to: '/uk', label: 'Software development company UK', blurb: 'UK-hours delivery and GDPR-ready builds' })
  }
  if (hay.includes('australia') || hay.includes('sydney') || hay.includes('melbourne')) {
    links.push({ to: '/australia', label: 'Software development company Australia', blurb: 'AEST overlap for Australian teams' })
  }
  if (hay.includes('europe') || hay.includes('german') || hay.includes('gdpr') || hay.includes('eu ')) {
    links.push({ to: '/europe', label: 'Software development company Europe', blurb: 'CET overlap and EU data protection' })
  }
  if (hay.includes('usa') || hay.includes('united states') || hay.includes('american')) {
    links.push({ to: '/usa', label: 'USA software development company', blurb: 'EST/PST-friendly delivery for US buyers' })
  }
  if (hay.includes('uae') || hay.includes('dubai') || hay.includes('abu dhabi')) {
    links.push({ to: '/uae', label: 'Software development company UAE & Dubai', blurb: 'Secondary Gulf market page' })
  }
  if (hay.includes('pakistan') || hay.includes('lahore') || hay.includes('karachi')) {
    links.push({ to: '/pakistan', label: 'Software house Pakistan', blurb: 'Secondary delivery-team page' })
  }
  if (
    hay.includes('web developer') ||
    hay.includes('web development') ||
    hay.includes('website development') ||
    hay.includes('react') ||
    hay.includes('mern') ||
    hay.includes('next.js') ||
    hay.includes('saas') ||
    hay.includes('mvp')
  ) {
    links.push({
      to: '/services/web-development',
      label: 'Web development company services',
      blurb: 'React, MERN, SaaS and custom web apps',
    })
  }
  if (hay.includes('mobile') || hay.includes('react native') || hay.includes('flutter')) {
    links.push({
      to: '/services/mobile-app-development',
      label: 'Mobile app development services',
      blurb: 'React Native & Flutter apps',
    })
  }
  if (hay.includes('ai') || hay.includes('llm')) {
    links.push({
      to: '/services/ai-solutions',
      label: 'AI software & automation',
      blurb: 'Practical LLM features with ROI gates',
    })
  }
  if (hay.includes('cloud') || hay.includes('devops') || hay.includes('aws')) {
    links.push({
      to: '/services/cloud-devops',
      label: 'Cloud & DevOps services',
      blurb: 'CI/CD, AWS and secure releases',
    })
  }
  if (hay.includes('custom') || hay.includes('enterprise') || hay.includes('erp')) {
    links.push({
      to: '/services/custom-software',
      label: 'Custom software development',
      blurb: 'ERP, CRM and workflow platforms',
    })
  }
  if (hay.includes('ecommerce') || hay.includes('shopify') || hay.includes('woocommerce')) {
    links.push({
      to: '/services/ecommerce',
      label: 'Ecommerce development',
      blurb: 'Stores, headless commerce and checkout',
    })
  }
  if (hay.includes('wordpress') || hay.includes('elementor')) {
    links.push({
      to: '/services/wordpress',
      label: 'WordPress development services',
      blurb: 'Business sites you can edit and grow',
    })
  }

  links.push(
    { to: '/portfolio', label: 'See our live portfolio', blurb: 'Real client sites and app demos' },
    { to: '/contact', label: 'Get a free consultation', blurb: 'Scoped estimate within one business day' },
    { to: '/services', label: 'All software services', blurb: 'End-to-end product engineering' },
  )

  const seen = new Set()
  return links.filter((l) => {
    if (seen.has(l.to)) return false
    seen.add(l.to)
    return true
  }).slice(0, limit)
}

/** Featured blog posts for hub pages (markets / services). */
export function getHubPosts({ market, serviceSlug, limit = 3 } = {}) {
  let list = blogPosts.slice()
  if (market) {
    const m = market.toLowerCase()
    list = list.filter((p) => {
      const hay = `${p.category} ${(p.keywords || []).join(' ')} ${p.slug}`.toLowerCase()
      if (m === 'usa') return hay.includes('usa') || hay.includes('united states')
      if (m === 'uk') return hay.includes(' uk') || hay.includes('united kingdom') || hay.includes('london')
      if (m === 'australia') return hay.includes('australia') || hay.includes('sydney')
      if (m === 'europe') return hay.includes('europe') || hay.includes('gdpr')
      if (m === 'uae') return hay.includes('uae') || hay.includes('dubai')
      if (m === 'pakistan') return hay.includes('pakistan') || hay.includes('lahore')
      return true
    })
  }
  if (serviceSlug) {
    const s = serviceSlug.toLowerCase()
    list = list.filter((p) => `${p.slug} ${(p.keywords || []).join(' ')}`.toLowerCase().includes(s.split('-')[0]))
  }
  if (!list.length) list = blogPosts
  return list.slice(0, limit).map((p) => ({
    to: `/blog/${p.slug}`,
    label: p.title,
    blurb: p.excerpt,
  }))
}

export function getPageHubs(page) {
  const marketTail = { to: '/contact', label: 'Start a project in your market', blurb: 'Free consultation with written scope' }
  switch (page) {
    case 'home':
      return [...marketHubs, ...hubLinks.services.slice(0, 3), hubLinks.core.find((l) => l.to === '/portfolio'), hubLinks.core.find((l) => l.to === '/blog')].filter(Boolean)
    case 'services':
      return [...marketHubs, ...getHubPosts({ limit: 3 }), { to: '/portfolio', label: 'Portfolio of shipped products', blurb: 'Live sites and demos' }, { to: '/contact', label: 'Request a services quote', blurb: 'Free consultation' }]
    case 'portfolio':
      return [...marketHubs, ...hubLinks.services.slice(0, 4), { to: '/blog', label: 'Read delivery guides', blurb: 'How buyers evaluate software partners' }, { to: '/contact', label: 'Start a similar project', blurb: 'Talk through your scope' }]
    case 'about':
      return [...marketHubs, { to: '/services', label: 'Explore our services', blurb: 'Custom, web, mobile, cloud, AI' }, { to: '/portfolio', label: 'See work we shipped', blurb: 'Live production projects' }, { to: '/contact', label: 'Work with Shansofts', blurb: 'Book a discovery call' }]
    case 'contact':
      return [...marketHubs, { to: '/services', label: 'Review services before you enquire', blurb: 'Match your need to a delivery model' }, { to: '/portfolio', label: 'Browse portfolio examples', blurb: 'Proof of delivery' }, { to: '/blog', label: 'Read buying guides', blurb: 'Scope smarter before kickoff' }]
    case 'blog':
      return [...marketHubs, ...hubLinks.services.slice(0, 4), { to: '/contact', label: 'Discuss your project', blurb: 'From guide to scoped engagement' }]
    case 'usa':
    case 'uk':
    case 'australia':
    case 'europe': {
      const market = page === 'usa' ? 'USA' : page === 'uk' ? 'UK' : page === 'australia' ? 'Australia' : 'Europe'
      return [
        ...getHubPosts({ market: page, limit: 3 }),
        { to: '/services/web-development', label: `Web development for ${market} buyers`, blurb: 'React, MERN and custom web apps' },
        { to: '/services/custom-software', label: `Custom software for ${market} teams`, blurb: 'ERP, CRM and workflow systems' },
        { to: '/services', label: `Software services for ${market}`, blurb: 'SaaS, MERN, mobile, cloud and AI' },
        ...marketHubs.filter((m) => m.to !== `/${page}`).slice(0, 2),
        { to: '/portfolio', label: 'Portfolio of live work', blurb: 'Live products and demos' },
        { ...marketTail },
      ]
    }
    case 'uae':
      return [
        ...getHubPosts({ market: 'uae', limit: 3 }),
        { to: '/services', label: 'Software services for UAE & Dubai', blurb: 'Web, mobile, custom, ecommerce' },
        { to: '/usa', label: 'Software development company USA', blurb: 'Primary market page' },
        { to: '/portfolio', label: 'Client websites & apps', blurb: 'Live production work' },
        { to: '/contact', label: 'Start a UAE project', blurb: 'Free consultation' },
      ]
    case 'pakistan':
      return [
        ...getHubPosts({ market: 'pakistan', limit: 2 }),
        { to: '/services', label: 'Software services from Pakistan', blurb: 'Custom, MERN, mobile, cloud' },
        { to: '/usa', label: 'Software development company USA', blurb: 'Primary market page' },
        { to: '/portfolio', label: 'Shipped projects', blurb: 'Live sites and demos' },
        { to: '/contact', label: 'Start a project', blurb: 'Dedicated teams & projects' },
      ]
    default:
      return hubLinks.core
  }
}
