import { Helmet } from 'react-helmet-async'
import { site } from '../data/site'
import {
  absUrl,
  buildTitle,
  LOCALE_REGION,
  OG_LOCALES,
  organizationSchema,
  REGIONAL_ALTERNATES,
  REGIONAL_PATHS,
  serializeJsonLd,
  toAbs,
  toGraph,
  webPageSchema,
  websiteSchema,
} from '../utils/seo'

export { REGIONAL_ALTERNATES }

/**
 * Head metadata for a page. Rendered by react-helmet-async (and baked in by prerender).
 * - title: primary keyword first; brand appended last (see buildTitle)
 * - path: used for canonical, og:url, and regional hreflang (/usa, /uk, /australia, /europe)
 * - alternates: optional [{hreflang, href}] overriding the automatic regional set
 * - pageType: schema.org WebPage subtype (e.g. 'AboutPage', 'ContactPage', 'CollectionPage')
 * - jsonLd: schema object or array; merged with Organization/WebSite/WebPage into one @graph
 */
export default function SEO({
  title,
  description,
  path = '/',
  image,
  imageAlt,
  imageWidth = site.ogImageWidth,
  imageHeight = site.ogImageHeight,
  jsonLd,
  type = 'website',
  pageType = 'WebPage',
  keywords,
  noindex = false,
  publishedTime,
  modifiedTime,
  author,
  locale = 'en_US',
  alternates,
}) {
  const fullTitle = buildTitle(title)
  const canonical = absUrl(path)
  const ogImage = toAbs(image || site.ogImage)
  const robots = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  const normPath = canonical.replace(site.domain, '') || '/'
  const hreflangs =
    alternates ?? (REGIONAL_PATHS.includes(normPath) ? REGIONAL_ALTERNATES : [])
  const altLocales = OG_LOCALES.filter((l) => l !== locale)
  const region = LOCALE_REGION[locale]
  const htmlLang = locale.replace('_', '-')

  const pageSchemas = Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : jsonLd ? [jsonLd] : []
  const hasBreadcrumb = pageSchemas.some((s) => s?.['@type'] === 'BreadcrumbList')

  // Org, WebSite and WebPage are always present so entity refs resolve; duplicates (same @id) are dropped.
  const autoNodes = noindex
    ? [organizationSchema()]
    : [
        organizationSchema(),
        websiteSchema(),
        webPageSchema({
          path,
          title: fullTitle,
          description,
          type: pageType,
          breadcrumb: hasBreadcrumb,
          image: ogImage,
          datePublished: publishedTime,
          dateModified: modifiedTime || publishedTime,
        }),
      ]
  const graph = toGraph([...autoNodes, ...pageSchemas])

  return (
    <Helmet htmlAttributes={{ lang: htmlLang }}>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content={author || site.name} />
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
      {region && <meta name="geo.region" content={region} />}
      <link rel="canonical" href={canonical} />

      {hreflangs.map((h) => (
        <link key={h.hreflang} rel="alternate" hrefLang={h.hreflang} href={h.href} />
      ))}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={locale} />
      {altLocales.map((alt) => (
        <meta key={alt} property="og:locale:alternate" content={alt} />
      ))}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:width" content={String(imageWidth)} />
      <meta property="og:image:height" content={String(imageHeight)} />
      <meta property="og:image:alt" content={imageAlt || fullTitle} />

      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === 'article' && <meta property="article:author" content={author || site.name} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={site.twitterHandle} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={imageAlt || fullTitle} />

      <meta name="theme-color" content="#16A34A" />

      {/* react-helmet-async ignores dangerouslySetInnerHTML; pass JSON-LD as children. */}
      <script type="application/ld+json">{serializeJsonLd(graph)}</script>
    </Helmet>
  )
}
