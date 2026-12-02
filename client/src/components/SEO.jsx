import { Helmet } from 'react-helmet-async'
import { site } from '../data/site'

export default function SEO({
  title,
  description,
  path = '',
  image,
  jsonLd,
  type = 'website',
  keywords,
  noindex = false,
  publishedTime,
  modifiedTime,
  author,
  locale = 'en_US',
}) {
  // Brand first so browser tabs always show "Shansofts" when truncated.
  const fullTitle = title
    ? title.startsWith(site.name)
      ? title
      : title.includes(site.name)
        ? `${site.name} | ${title.replace(new RegExp(`\\s*\\|?\\s*${site.name}\\s*\\|?\\s*`, 'i'), '').trim()}`
        : `${site.name} | ${title}`
    : `${site.name} | Custom Software, Web & Mobile App Development`
  const url = `${site.domain}${path || '/'}`
  const ogImage = image || site.ogImage || `${site.domain}/og-image.png`
  const robots = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  const schemas = Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : jsonLd ? [jsonLd] : []
  const altLocales = ['en_US', 'en_AE', 'en_PK'].filter((l) => l !== locale)

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content={author || site.name} />
      <meta name="robots" content={robots} />
      <meta name="googlebot" content={robots} />
      <meta
        name="geo.region"
        content={locale === 'en_AE' ? 'AE' : locale === 'en_PK' ? 'PK' : 'US'}
      />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={locale} />
      {altLocales.map((alt) => (
        <meta key={alt} property="og:locale:alternate" content={alt} />
      ))}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={fullTitle} />

      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === 'article' && (
        <meta property="article:author" content={author || site.name} />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      <meta name="theme-color" content="#16A34A" />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
