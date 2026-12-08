import { blogPosts } from './blog'
import { locationList } from './locations'
import { services } from './services'

/** Keyword-rich hub links for sitewide internal linking (Google-friendly descriptive anchors). */
export const hubLinks = {
  core: [
    { to: '/services', label: 'Software development services', blurb: 'Custom software, web, mobile, cloud & AI' },
    { to: '/portfolio', label: 'Live project portfolio', blurb: 'SaaS, WordPress, ERP demos and client sites' },
    { to: '/blog', label: 'Software & IT guides', blurb: 'Buying guides for USA, UAE and Pakistan' },
    { to: '/contact', label: 'Free project consultation', blurb: 'Tell us what you want to build' },
    { to: '/about', label: 'About Shansofts', blurb: 'How we deliver production-ready software' },
  ],
  markets: locationList.map((loc) => ({
    to: loc.path,
    label: `${loc.shortName} software development company`,
    blurb: loc.headline,
  })),
  services: services.slice(0, 6).map((s) => ({
    to: `/services/${s.slug}`,
    label: s.title,
    blurb: s.short,
  })),
}

export const footerResources = [
  { to: '/usa', label: 'Software development company USA' },
  { to: '/uae', label: 'Software development company Dubai' },
  { to: '/pakistan', label: 'Software house Lahore & Pakistan' },
  { to: '/blog/how-to-hire-web-developer-usa', label: 'How to hire a web developer in the USA' },
  { to: '/blog/website-development-cost-usa', label: 'Website development cost in the USA' },
  { to: '/blog/software-development-company-usa-2026', label: 'Hire a software company in the USA' },
  { to: '/blog/software-development-company-dubai-uae', label: 'Dubai software company buyer’s guide' },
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

  if (hay.includes('usa') || hay.includes('united states') || hay.includes('american')) {
    links.push({ to: '/usa', label: 'USA software development company', blurb: 'EST/PST-friendly delivery for US buyers' })
  }
  if (hay.includes('uae') || hay.includes('dubai') || hay.includes('abu dhabi') || hay.includes('gulf')) {
    links.push({ to: '/uae', label: 'Software development company Dubai & UAE', blurb: 'Web, mobile and custom software for Gulf teams' })
  }
  if (hay.includes('pakistan') || hay.includes('lahore') || hay.includes('karachi')) {
    links.push({ to: '/pakistan', label: 'Software house Pakistan', blurb: 'Lahore, Karachi and Islamabad delivery' })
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
  switch (page) {
    case 'home':
      return [...hubLinks.markets, ...hubLinks.services.slice(0, 3), hubLinks.core.find((l) => l.to === '/portfolio'), hubLinks.core.find((l) => l.to === '/blog')].filter(Boolean)
    case 'services':
      return [...hubLinks.markets, ...getHubPosts({ limit: 3 }), { to: '/portfolio', label: 'Portfolio of shipped products', blurb: 'Live sites and demos' }, { to: '/contact', label: 'Request a services quote', blurb: 'Free consultation' }]
    case 'portfolio':
      return [...hubLinks.markets, ...hubLinks.services.slice(0, 4), { to: '/blog', label: 'Read delivery guides', blurb: 'How buyers evaluate software partners' }, { to: '/contact', label: 'Start a similar project', blurb: 'Talk through your scope' }]
    case 'about':
      return [...hubLinks.markets, { to: '/services', label: 'Explore our services', blurb: 'Custom, web, mobile, cloud, AI' }, { to: '/portfolio', label: 'See work we shipped', blurb: 'Live production projects' }, { to: '/contact', label: 'Work with Shansofts', blurb: 'Book a discovery call' }]
    case 'contact':
      return [...hubLinks.markets, { to: '/services', label: 'Review services before you enquire', blurb: 'Match your need to a delivery model' }, { to: '/portfolio', label: 'Browse portfolio examples', blurb: 'Proof of delivery' }, { to: '/blog', label: 'Read buying guides', blurb: 'Scope smarter before kickoff' }]
    case 'blog':
      return [...hubLinks.markets, ...hubLinks.services.slice(0, 4), { to: '/contact', label: 'Discuss your project', blurb: 'From guide to scoped engagement' }]
    case 'usa':
      return [
        ...getHubPosts({ market: 'usa', limit: 4 }),
        {
          to: '/services/web-development',
          label: 'Web development for USA buyers',
          blurb: 'React, MERN and custom web apps',
        },
        { to: '/services', label: 'USA-ready software services', blurb: 'SaaS, MERN, mobile, AWS' },
        { to: '/uae', label: 'Also serving UAE / Dubai', blurb: 'Gulf market page' },
        { to: '/pakistan', label: 'Pakistan engineering delivery', blurb: 'Lahore, Karachi, Islamabad' },
        { to: '/portfolio', label: 'USA-relevant portfolio work', blurb: 'Live products and demos' },
        { to: '/contact', label: 'Hire for a USA project', blurb: 'Free consultation' },
      ]
    case 'uae':
      return [
        ...getHubPosts({ market: 'uae', limit: 4 }),
        { to: '/services', label: 'Dubai & UAE software services', blurb: 'Web, mobile, custom, ecommerce' },
        { to: '/usa', label: 'Also serving USA buyers', blurb: 'US market page' },
        { to: '/pakistan', label: 'Pakistan delivery partner', blurb: 'Export-ready engineering' },
        { to: '/portfolio', label: 'Client websites & apps', blurb: 'Live production work' },
        { to: '/contact', label: 'Start a UAE project', blurb: 'Gulf-friendly hours' },
      ]
    case 'pakistan':
      return [
        ...getHubPosts({ market: 'pakistan', limit: 2 }),
        { to: '/services', label: 'Software services in Pakistan', blurb: 'Custom, MERN, mobile, cloud' },
        { to: '/usa', label: 'USA outsourcing partner page', blurb: 'For export clients' },
        { to: '/uae', label: 'UAE / Dubai market page', blurb: 'Gulf projects' },
        { to: '/blog/software-development-company-usa-2026', label: 'USA hiring guide', blurb: 'Useful for PK export teams' },
        { to: '/portfolio', label: 'Shipped projects', blurb: 'Live sites and demos' },
        { to: '/contact', label: 'Hire developers in Pakistan', blurb: 'Dedicated teams & projects' },
      ]
    default:
      return hubLinks.core
  }
}
