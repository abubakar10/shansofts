import { site, techStack } from '../data/site'

const BRAND = site.name
const DOMAIN = site.domain
const CTX = 'https://schema.org'

export const ORG_ID = `${DOMAIN}/#organization`
export const WEBSITE_ID = `${DOMAIN}/#website`
export const TITLE_MAX = 60
export const DEFAULT_TITLE_PHRASE = 'Custom Software & Web App Development Company'

// Locales shown in og:locale:alternate (current page's locale is removed at render time).
export const OG_LOCALES = ['en_US', 'en_GB', 'en_AU', 'en_IE']
// Locale -> ISO country for the legacy geo.region meta. Europe (en_IE) intentionally omitted.
export const LOCALE_REGION = { en_US: 'US', en_GB: 'GB', en_AU: 'AU', en_AE: 'AE', en_PK: 'PK' }
// Regional landing pages that get the hreflang cluster automatically.
export const REGIONAL_PATHS = ['/usa', '/uk', '/australia', '/europe']
export const REGIONAL_ALTERNATES = [
  { hreflang: 'en-US', href: `${DOMAIN}/usa` },
  { hreflang: 'en-GB', href: `${DOMAIN}/uk` },
  { hreflang: 'en-AU', href: `${DOMAIN}/australia` },
  { hreflang: 'en-IE', href: `${DOMAIN}/europe` },
  { hreflang: 'x-default', href: `${DOMAIN}/` },
]

export const FOUNDER = {
  '@type': 'Person',
  '@id': `${DOMAIN}/#founder`,
  name: 'Malik Abubakar',
  jobTitle: 'Founder & Strategy Lead',
  image: `${DOMAIN}/abubakar-photo.png`,
  worksFor: { '@id': ORG_ID },
}

const KNOWS_ABOUT = [
  'Custom software development',
  'Web development',
  'Mobile app development',
  'Cloud and DevOps',
  'AI solutions',
  'UI/UX design',
  'Ecommerce development',
  ...techStack,
]

const COUNTRY = (name) => ({ '@type': 'Country', name })
const EUROPE_PLACE = { '@type': 'Place', name: 'Europe' }

// Primary markets first, then secondary (UAE/Pakistan kept as additional).
export const SERVICE_AREAS = [
  COUNTRY('United States'),
  COUNTRY('United Kingdom'),
  COUNTRY('Australia'),
  EUROPE_PLACE,
  COUNTRY('Ireland'),
  COUNTRY('Germany'),
  COUNTRY('Netherlands'),
  COUNTRY('United Arab Emirates'),
  COUNTRY('Pakistan'),
]

const AREA_BY_SLUG = {
  usa: [COUNTRY('United States')],
  uk: [COUNTRY('United Kingdom')],
  australia: [COUNTRY('Australia')],
  europe: [EUROPE_PLACE, COUNTRY('Ireland'), COUNTRY('Germany'), COUNTRY('Netherlands')],
  uae: [COUNTRY('United Arab Emirates')],
  pakistan: [COUNTRY('Pakistan')],
}

// ---------- helpers ----------

// Remove undefined/null keys (shallow) so emitted JSON-LD stays clean.
export function prune(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null))
}

// Canonical absolute URL: no trailing slash except the root, no query/hash.
export function absUrl(path = '/') {
  if (!path || path === '/') return `${DOMAIN}/`
  if (/^https?:\/\//i.test(path)) {
    const clean = path.split(/[?#]/)[0].replace(/\/+$/, '')
    return clean === DOMAIN ? `${DOMAIN}/` : clean
  }
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '')
  return clean ? `${DOMAIN}${clean.startsWith('/') ? clean : `/${clean}`}` : `${DOMAIN}/`
}

export function toAbs(u) {
  if (!u) return u
  if (/^https?:\/\//i.test(u)) return u
  return `${DOMAIN}${u.startsWith('/') ? u : `/${u}`}`
}

// Brand is always last. Splits on "|" / spaced dashes, drops brand segments,
// trims segments from the end (keeping the primary keyword first) to fit TITLE_MAX.
export function buildTitle(title) {
  const suffix = ` | ${BRAND}`
  const raw = (title || '').trim()
  if (!raw) return `${DEFAULT_TITLE_PHRASE}${suffix}`

  const segs = raw.split(/\s*\|\s*|\s+[–—-]\s+/).map((s) => s.trim()).filter(Boolean)
  const brandRe = new RegExp(`^${BRAND}$`, 'i')
  const hasBrandSegment = segs.some((s) => brandRe.test(s))
  const embeddedBrand = new RegExp(`\\b${BRAND}\\b`, 'i').test(raw)

  // Brand lives inside a phrase (e.g. "Why Shansofts builds ..."): leave as written.
  if (!hasBrandSegment && embeddedBrand) return raw

  let primary = segs.filter((s) => !brandRe.test(s))
  if (!primary.length) return `${DEFAULT_TITLE_PHRASE}${suffix}`

  let out = primary.join(' | ') + suffix
  while (out.length > TITLE_MAX && primary.length > 1) {
    primary = primary.slice(0, -1)
    out = primary.join(' | ') + suffix
  }
  if (out.length > TITLE_MAX) {
    const budget = TITLE_MAX - suffix.length
    let head = primary[0]
    if (head.length > budget) {
      const cut = head.slice(0, budget + 1).replace(/\s+\S*$/, '')
      head = (cut || head.slice(0, budget)).replace(/[\s,:;|–—-]+$/, '')
    }
    out = head + suffix
  }
  return out
}

// Merge schema nodes into one @graph: strip nested @context, dedupe by @id (first wins).
export function toGraph(nodes) {
  const seen = new Set()
  const out = []
  const flat = nodes.flatMap((n) => (n && n['@graph'] ? n['@graph'] : [n])).filter(Boolean)
  for (const n of flat) {
    const { '@context': _ctx, ...node } = n
    if (node['@id']) {
      if (seen.has(node['@id'])) continue
      seen.add(node['@id'])
    }
    out.push(node)
  }
  return { '@context': CTX, '@graph': out }
}

// Escape "<" so content can never close the script tag.
export function serializeJsonLd(graph) {
  return JSON.stringify(graph).replace(/</g, '\\u003c')
}

// ---------- entities ----------

export function organizationSchema() {
  return {
    '@context': CTX,
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND,
    url: `${DOMAIN}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${DOMAIN}/#logo`,
      url: `${DOMAIN}/logo.png`,
      width: 1995,
      height: 657,
    },
    description:
      'Remote-first software company building custom software, web and mobile apps, cloud and DevOps, and AI solutions for clients in the USA, UK, Australia and Europe.',
    email: site.email,
    founder: FOUNDER,
    knowsAbout: KNOWS_ABOUT,
    areaServed: SERVICE_AREAS,
    sameAs: Object.values(site.social),
    contactPoint: {
      '@type': 'ContactPoint',
      email: site.email,
      contactType: 'sales',
      areaServed: SERVICE_AREAS,
      availableLanguage: ['English'],
    },
  }
}

export function websiteSchema() {
  return {
    '@context': CTX,
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${DOMAIN}/`,
    name: BRAND,
    description: site.coverage,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  }
}

// Generic WebPage node. The SEO component emits one per page automatically.
export function webPageSchema({
  path = '/',
  title,
  description,
  type = 'WebPage',
  breadcrumb = false,
  image,
  datePublished,
  dateModified,
} = {}) {
  const url = absUrl(path)
  return prune({
    '@context': CTX,
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    breadcrumb: breadcrumb ? { '@id': `${url}#breadcrumb` } : undefined,
    primaryImageOfPage: image ? { '@type': 'ImageObject', url: toAbs(image) } : undefined,
    datePublished,
    dateModified,
  })
}

export function professionalServiceSchema() {
  return {
    '@context': CTX,
    '@type': 'ProfessionalService',
    '@id': `${DOMAIN}/#business`,
    name: BRAND,
    url: `${DOMAIN}/`,
    image: site.ogImage,
    description:
      'Custom software development, web apps, mobile apps, cloud and DevOps, and AI solutions for startups and enterprises in the USA, UK, Australia and Europe.',
    email: site.email,
    priceRange: '$$',
    areaServed: SERVICE_AREAS,
    serviceType: [
      'Custom Software Development',
      'Web Development',
      'Mobile App Development',
      'Cloud & DevOps',
      'AI Solutions',
      'UI/UX Design',
      'Ecommerce Development',
    ],
    sameAs: Object.values(site.social),
  }
}

export function locationServiceSchema(location) {
  const url = absUrl(location.path)
  const serviceNames = (location.services || []).map((s) => (typeof s === 'string' ? s : s.title))
  const areas = AREA_BY_SLUG[location.slug] || [{ '@type': 'Place', name: location.name }]
  const cities = (location.cities || []).slice(0, 8).map((city) => ({ '@type': 'City', name: city }))
  return {
    '@context': CTX,
    '@type': 'ProfessionalService',
    '@id': `${url}#service`,
    name: `${BRAND} — ${location.title}`,
    url,
    image: toAbs(location.image) || site.ogImage,
    description: location.description,
    email: site.email,
    priceRange: '$$',
    areaServed: [...areas, ...cities],
    serviceType: serviceNames,
    provider: { '@id': ORG_ID },
    availableLanguage: ['English'],
  }
}

export function breadcrumbSchema(items = []) {
  const last = items[items.length - 1]
  return {
    '@context': CTX,
    '@type': 'BreadcrumbList',
    '@id': `${absUrl(last?.path || '/')}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absUrl(item.path || '/'),
    })),
  }
}

// Generic ItemList (blog index, portfolio, etc.). items: [{ name, path, image? }]
export function itemListSchema({ name, items = [] } = {}) {
  return prune({
    '@context': CTX,
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) =>
      prune({
        '@type': 'ListItem',
        position: i + 1,
        name: it.name,
        url: absUrl(it.path),
        image: it.image ? toAbs(it.image) : undefined,
      }),
    ),
  })
}

export function faqSchema(faqs = []) {
  return {
    '@context': CTX,
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }
}

// post: { slug, title, description, image, publishedAt, updatedAt, author, authorType?, authorUrl?,
//         keywords[], category?, wordCount? }
// authorType 'Person' | 'Organization' overrides the name heuristic.
export function articleSchema(post) {
  const url = absUrl(`/blog/${post.slug}`)
  const isPerson = post.authorType
    ? post.authorType === 'Person'
    : Boolean(post.author) && !/team|shansofts/i.test(post.author)
  const author = isPerson
    ? prune({ '@type': 'Person', name: post.author, url: post.authorUrl ? absUrl(post.authorUrl) : undefined })
    : { '@type': 'Organization', name: post.author || BRAND, url: `${DOMAIN}/` }

  return prune({
    '@context': CTX,
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    url,
    headline: post.title,
    description: post.description,
    image: post.image ? { '@type': 'ImageObject', url: toAbs(post.image) } : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en',
    articleSection: post.category,
    wordCount: post.wordCount,
    keywords: post.keywords?.join(', '),
  })
}

export function serviceListSchema(services = []) {
  return {
    '@context': CTX,
    '@type': 'ItemList',
    itemListElement: services.map((s, i) => ({
      '@type': 'Service',
      position: i + 1,
      name: s.title,
      description: s.short,
      provider: { '@id': ORG_ID },
      url: absUrl(`/services/${s.slug}`),
    })),
  }
}

const CURRENCY_BY_SYMBOL = { '$': 'USD', 'US$': 'USD', '£': 'GBP', '€': 'EUR', 'A$': 'AUD' }

// Parses "From $500" / "From £1,200" into a PriceSpecification minPrice. "Custom" yields no price.
function packageOffer(pkg) {
  const m = /^from\s*(A\$|US\$|\$|£|€)?\s*([\d,]+(?:\.\d+)?)/i.exec(pkg.price || '')
  const currency = m ? CURRENCY_BY_SYMBOL[m[1] || '$'] : undefined
  const minPrice = m ? Number(m[2].replace(/,/g, '')) : undefined
  return prune({
    '@type': 'Offer',
    name: pkg.title,
    description: pkg.description,
    seller: { '@id': ORG_ID },
    priceSpecification:
      minPrice !== undefined
        ? { '@type': 'PriceSpecification', minPrice, priceCurrency: currency }
        : undefined,
  })
}

// service.packages: [{ title, price, description }] from data (optional).
export function servicePageSchema(service) {
  const url = absUrl(`/services/${service.slug}`)
  const packages = service.packages || []
  return prune({
    '@context': CTX,
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.title,
    description: service.description,
    provider: { '@id': ORG_ID },
    url,
    areaServed: SERVICE_AREAS,
    serviceType: service.title,
    hasOfferCatalog: packages.length
      ? {
          '@type': 'OfferCatalog',
          name: `${service.title} packages`,
          itemListElement: packages.map(packageOffer),
        }
      : undefined,
  })
}
