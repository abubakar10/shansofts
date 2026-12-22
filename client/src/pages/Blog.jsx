import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import SeoHub from '../components/SeoHub'
import { blogPosts } from '../data/blog'
import { getPageHubs } from '../data/internalLinks'
import { breadcrumbSchema, itemListSchema, organizationSchema } from '../utils/seo'
import { site } from '../data/site'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog' },
]

const sortedPosts = [...blogPosts].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
const categories = ['All', ...Array.from(new Set(sortedPosts.map((p) => p.category))).sort()]

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function matches(post, category, query) {
  if (category !== 'All' && post.category !== category) return false
  if (!query) return true
  const haystack = [post.title, post.excerpt, post.category, ...(post.keywords || [])].join(' ').toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term))
}

export default function Blog() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const visible = useMemo(
    () => sortedPosts.filter((p) => matches(p, category, query.trim())),
    [category, query],
  )

  return (
    <>
      <SEO
        title="Software Buying Guides for USA, UK, Australia and Europe"
        description="Buyer guides from Shansofts on software costs, GDPR, EU AI Act, Australian Privacy Act, SaaS stacks and remote delivery for USA, UK, Australia and Europe."
        path="/blog"
        pageType="CollectionPage"
        keywords="software development cost UK, app development cost Australia, GDPR app development, EU AI Act software teams, SaaS tech stack, nearshore software development"
        jsonLd={[
          organizationSchema(),
          breadcrumbSchema(crumbs),
          itemListSchema({
            name: `${site.name} software and IT guides`,
            items: sortedPosts.map((p) => ({ name: p.title, path: `/blog/${p.slug}`, image: p.image })),
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: `${site.name} Blog`,
            url: `${site.domain}/blog`,
            description: 'Buyer guides on custom software, AI, cloud and product delivery.',
            publisher: { '@id': `${site.domain}/#organization` },
          },
        ]}
      />

      <section className="section pb-10 pt-10">
        <div className="container-app">
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Insights"
            title="Software & IT guides that help you decide faster"
            subtitle="Practical articles for founders and product leaders evaluating custom software, AI, mobile and cloud delivery in the USA, UK, Australia, Europe and the UAE."
          />
          <p className="mt-4 max-w-2xl text-sm text-body">
            Explore our{' '}
            <Link to="/usa" className="font-semibold text-brand-700 hover:underline">
              USA
            </Link>
            ,{' '}
            <Link to="/uk" className="font-semibold text-brand-700 hover:underline">
              UK
            </Link>
            ,{' '}
            <Link to="/australia" className="font-semibold text-brand-700 hover:underline">
              Australia
            </Link>
            ,{' '}
            <Link to="/europe" className="font-semibold text-brand-700 hover:underline">
              Europe
            </Link>{' '}
            and{' '}
            <Link to="/uae" className="font-semibold text-brand-700 hover:underline">
              UAE
            </Link>{' '}
            pages, or jump to{' '}
            <Link to="/services" className="font-semibold text-brand-700 hover:underline">
              services
            </Link>
            .
          </p>

          <form role="search" className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between" onSubmit={(e) => e.preventDefault()}>
            <div role="group" aria-label="Filter guides by market or topic" className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                    category === c
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-line bg-white text-body hover:border-brand-300 hover:text-brand-700'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="flex w-full flex-col gap-1 text-sm font-medium text-heading md:w-72">
              <span className="sr-only">Search guides</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search guides, e.g. GDPR, AUD, nearshore"
                className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-body outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            </label>
          </form>
          <p className="mt-4 text-sm text-body" aria-live="polite">
            Showing {visible.length} of {sortedPosts.length} guides
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-app">
          {visible.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-8 text-center">
              <p className="text-body">No guides match that search yet.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All')
                  setQuery('')
                }}
                className="btn-primary mt-4"
              >
                Show all guides
              </button>
            </div>
          ) : (
            <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((post, i) => (
                <li key={post.slug}>
                  <Reveal delay={(i % 3) * 0.06}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-card-hover">
                      <Link to={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden bg-surface">
                        <img
                          src={post.image}
                          alt={post.imageAlt || post.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          loading="lazy"
                          width="800"
                          height="500"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-brand-700">
                          {post.category}
                        </span>
                      </Link>
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-body">
                          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                          <span aria-hidden>·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h2 className="mt-3 font-display text-xl font-semibold text-heading">
                          <Link to={`/blog/${post.slug}`} className="hover:text-brand-700">
                            {post.title}
                          </Link>
                        </h2>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{post.excerpt}</p>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="mt-5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                        >
                          Read article<span className="sr-only"> about {post.title}</span> →
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <SeoHub
        title="From guides to markets & services"
        subtitle="Strong internal paths from the blog index to commercial pages."
        links={getPageHubs('blog')}
      />
    </>
  )
}
