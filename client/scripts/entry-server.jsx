import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import App from '../src/App.jsx'
import { services } from '../src/data/services.js'
import { blogPosts } from '../src/data/blog.js'
import { locationList } from '../src/data/locations.js'
import { REGIONAL_ALTERNATES, REGIONAL_PATHS } from '../src/utils/seo.js'

export const SITE_ORIGIN = 'https://shansofts.com'

// Regional hreflang cluster, shared with SEO.jsx via utils/seo.js.
export { REGIONAL_ALTERNATES, REGIONAL_PATHS }

const CORE_PATHS = ['/', '/services', '/portfolio', '/blog', '/about', '/contact']

// Every public, indexable route is derived from the data modules.
export function getRoutes() {
  const routes = new Map()
  const add = (path, lastmod) => {
    if (!routes.has(path)) routes.set(path, { path, lastmod })
  }
  CORE_PATHS.forEach((p) => add(p))
  services.forEach((s) => add(`/services/${s.slug}`))
  blogPosts.forEach((p) => add(`/blog/${p.slug}`, p.updatedAt || p.publishedAt))
  locationList.forEach((l) => add(l.path))
  return [...routes.values()]
}

export { services, blogPosts, locationList }

export function render(url) {
  const helmetContext = {}
  const html = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>,
  )
  return { html, helmet: helmetContext.helmet }
}
