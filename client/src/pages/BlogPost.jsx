import { Fragment, useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import SEO from '../components/SEO'
import Reveal from '../components/Reveal'
import SeoHub from '../components/SeoHub'
import FaqAccordion from '../components/FaqAccordion'
import { getPostBySlug, getRelatedPosts } from '../data/blog'
import { getPostHubLinks } from '../data/internalLinks'
import { leaders } from '../data/home'
import { site } from '../data/site'
import { articleSchema, breadcrumbSchema, faqSchema, organizationSchema } from '../utils/seo'
import { imageSrcSet, SIZES } from '../utils/images'

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g

// Renders text with inline [label](url) links. Internal paths use router Link; others open in a new tab.
function renderInline(text) {
  const nodes = []
  let last = 0
  let match
  LINK_PATTERN.lastIndex = 0
  while ((match = LINK_PATTERN.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const [, label, href] = match
    const cls = 'font-medium text-brand-700 underline-offset-2 hover:underline'
    nodes.push(
      href.startsWith('/') ? (
        <Link key={`${href}-${match.index}`} to={href} className={cls}>
          {label}
        </Link>
      ) : (
        <a key={`${href}-${match.index}`} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {label}
        </a>
      ),
    )
    last = match.index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes.map((n, i) => <Fragment key={i}>{n}</Fragment>)
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Adds stable anchor ids to h2 blocks (used by both the TOC and the headings).
function withHeadingIds(content) {
  const seen = {}
  return content.map((block) => {
    if (block.type === 'sources') return { ...block, id: 'article-sources' }
    if (block.type !== 'h2') return block
    const base = slugify(block.text) || 'section'
    seen[base] = (seen[base] || 0) + 1
    const id = seen[base] > 1 ? `${base}-${seen[base]}` : base
    return { ...block, id }
  })
}

function countWords(content) {
  let words = 0
  for (const block of content) {
    if (block.text) words += block.text.split(/\s+/).length
    if (block.items) {
      for (const item of block.items) {
        const text = typeof item === 'string' ? item : item.label
        words += text.split(/\s+/).length
      }
    }
    if (block.rows) {
      for (const row of block.rows) words += row.join(' ').split(/\s+/).length
    }
  }
  return words
}

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function Block({ block }) {
  if (block.type === 'p') {
    return <p className="text-base leading-relaxed text-body sm:text-lg">{renderInline(block.text)}</p>
  }
  if (block.type === 'h2') {
    return (
      <h2
        id={block.id}
        className="scroll-mt-28 mt-10 font-display text-2xl font-bold text-heading sm:text-3xl"
      >
        {block.text}
      </h2>
    )
  }
  if (block.type === 'h3') {
    return <h3 className="mt-6 font-display text-xl font-semibold text-heading">{block.text}</h3>
  }
  if (block.type === 'ul') {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-body">
        {block.items.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ul>
    )
  }
  if (block.type === 'ol') {
    return (
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-body">
        {block.items.map((item) => (
          <li key={item}>{renderInline(item)}</li>
        ))}
      </ol>
    )
  }
  if (block.type === 'table') {
    return (
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        {block.caption && (
          <p className="border-b border-line bg-surface px-4 py-3 text-sm font-medium text-heading">
            {block.caption}
          </p>
        )}
        <table className="min-w-full text-left text-sm text-body">
          <thead className="bg-surface text-heading">
            <tr>
              {block.headers.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.join('|')} className="border-t border-line">
                {row.map((cell, i) => (
                  <td key={`${row[0]}-${i}`} className="px-4 py-3 align-top">
                    {renderInline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  if (block.type === 'cta') {
    return (
      <div className="mt-10 rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:p-8">
        <p className="font-display text-xl font-semibold text-heading">{block.text}</p>
        <Link to={block.href} className="btn-primary mt-4 inline-flex">
          {block.label} <FiArrowRight />
        </Link>
      </div>
    )
  }
  if (block.type === 'sources') {
    return (
      <section className="mt-12 rounded-2xl border border-line bg-surface p-6" aria-labelledby={block.id}>
        <h2 id={block.id} className="scroll-mt-28 font-display text-xl font-bold text-heading">
          {block.title || 'Sources'}
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-body">
          {block.items.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-700 hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    )
  }
  return null
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  const content = useMemo(() => (post ? withHeadingIds(post.content) : []), [post])
  const headings = useMemo(() => content.filter((b) => b.type === 'h2' && b.id), [content])
  const wordCount = useMemo(() => (post ? countWords(post.content) : 0), [post])

  if (!post) return <Navigate to="/blog" replace />

  const related = getRelatedPosts(post.slug)
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]
  const faqs = post.faqs || []
  const founder = leaders?.[0]
  const showToc = headings.length >= 3
  const jsonLd = [
    organizationSchema(),
    breadcrumbSchema(crumbs),
    articleSchema({ ...post, authorType: 'Organization', category: post.category, wordCount }),
    faqs.length ? faqSchema(faqs) : null,
  ].filter(Boolean)

  return (
    <>
      <SEO
        title={post.title}
        description={post.description}
        path={`/blog/${post.slug}`}
        image={post.image}
        imageAlt={post.imageAlt || post.title}
        imageWidth={1200}
        imageHeight={750}
        type="article"
        keywords={post.keywords.join(', ')}
        publishedTime={post.publishedAt}
        modifiedTime={post.updatedAt}
        author={post.author}
        jsonLd={jsonLd}
      />

      <article className="pb-20 pt-10">
        <div className="container-app max-w-3xl">

          <header>
            <div className="flex flex-wrap items-center gap-3 text-sm text-body">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {post.category}
              </span>
              <span>
                Published{' '}
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
              {post.updatedAt && post.updatedAt !== post.publishedAt && (
                <span>
                  · Updated{' '}
                  <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                </span>
              )}
              <span aria-hidden>·</span>
              <span>{post.readTime}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-heading text-balance sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-body">{post.excerpt}</p>
            <p className="mt-3 text-sm text-body">By {post.author}</p>
          </header>

          <figure className="mt-8 overflow-hidden rounded-2xl border border-line">
            <img
              src={post.image}
              srcSet={imageSrcSet(post.image)}
              sizes={SIZES.article}
              alt={post.imageAlt || post.title}
              className="aspect-[16/10] w-full object-cover"
              width="1200"
              height="750"
              fetchpriority="high"
              decoding="async"
            />
            {post.imageCaption && (
              <figcaption className="border-t border-line bg-surface px-4 py-3 text-sm text-body">
                {post.imageCaption}
              </figcaption>
            )}
          </figure>

          {showToc && (
            <nav
              aria-label="Table of contents"
              className="mt-8 rounded-2xl border border-line bg-surface p-5 text-sm text-body"
            >
              <p className="font-semibold text-heading">In this guide</p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="font-medium text-brand-700 hover:underline">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="prose-shansofts mt-10 space-y-5">
            {content.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

          {founder && (
            <aside
              aria-labelledby="author-box-heading"
              className="mt-12 flex items-start gap-4 rounded-2xl border border-line bg-white p-6"
            >
              {founder.image && (
                <img
                  src={founder.image}
                  alt={founder.imageAlt || `${founder.name}, ${founder.role}`}
                  width="64"
                  height="64"
                  loading="lazy"
                  className="h-16 w-16 flex-none rounded-full object-cover"
                />
              )}
              <div>
                <p id="author-box-heading" className="font-display text-base font-semibold text-heading">
                  About the Shansofts team
                </p>
                <p className="mt-1 text-sm leading-relaxed text-body">
                  This guide is written by the {site.name} team of engineers and strategists, who deliver
                  custom software, web, mobile, cloud and AI projects for clients in the USA, UK, Australia
                  and Europe. Led by {founder.name}, {founder.role}.
                </p>
              </div>
            </aside>
          )}

          {faqs.length > 0 && (
            <section className="mt-12" aria-labelledby="article-faq-heading">
              <h2 id="article-faq-heading" className="font-display text-2xl font-bold text-heading sm:text-3xl">
                Frequently asked questions
              </h2>
              <div className="mt-6">
                <FaqAccordion items={faqs} />
              </div>
            </section>
          )}

          <nav
            aria-label="In-article next steps"
            className="mt-10 rounded-2xl border border-line bg-surface p-5 text-sm text-body"
          >
            <p className="font-semibold text-heading">Helpful next pages</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              <li>
                <Link to="/services/web-development" className="font-medium text-brand-700 hover:underline">
                  Web development services
                </Link>
              </li>
              <li>
                <Link to="/services" className="font-medium text-brand-700 hover:underline">
                  All software services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="font-medium text-brand-700 hover:underline">
                  Live portfolio
                </Link>
              </li>
              <li>
                <Link to="/usa" className="font-medium text-brand-700 hover:underline">
                  USA market
                </Link>
              </li>
              <li>
                <Link to="/uk" className="font-medium text-brand-700 hover:underline">
                  UK market
                </Link>
              </li>
              <li>
                <Link to="/australia" className="font-medium text-brand-700 hover:underline">
                  Australia market
                </Link>
              </li>
              <li>
                <Link to="/europe" className="font-medium text-brand-700 hover:underline">
                  Europe market
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-medium text-brand-700 hover:underline">
                  Contact / quote
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700">
              <FiArrowLeft /> Back to blog
            </Link>
            <Link to="/contact" className="btn-primary">
              Start a project <FiArrowRight />
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <section className="container-app mt-16" aria-labelledby="related-heading">
            <h2 id="related-heading" className="font-display text-2xl font-bold text-heading">
              Related articles
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.06}>
                  <Link
                    to={`/blog/${r.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-line bg-white transition hover:border-brand-300 hover:shadow-card"
                  >
                    <img
                      src={r.image}
                      srcSet={imageSrcSet(r.image)}
                      sizes={SIZES.card}
                      alt={r.imageAlt || r.title}
                      className="aspect-[16/10] w-full object-cover transition group-hover:scale-[1.02]"
                      loading="lazy"
                      decoding="async"
                      width="1200"
                      height="750"
                    />
                    <div className="p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{r.category}</p>
                      <h3 className="mt-1 font-display text-base font-semibold text-heading group-hover:text-brand-700">
                        {r.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <SeoHub
          title="Services & markets related to this guide"
          subtitle="Contextual internal links based on this article’s topic — for users and crawl depth."
          links={getPostHubLinks(post)}
        />
      </article>
    </>
  )
}
