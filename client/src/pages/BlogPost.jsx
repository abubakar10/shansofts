import { Link, Navigate, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import Reveal from '../components/Reveal'
import SeoHub from '../components/SeoHub'
import FaqAccordion from '../components/FaqAccordion'
import { getPostBySlug, getRelatedPosts } from '../data/blog'
import { getPostHubLinks } from '../data/internalLinks'
import { articleSchema, breadcrumbSchema, faqSchema, organizationSchema } from '../utils/seo'

function Block({ block }) {
  if (block.type === 'p') {
    return <p className="text-base leading-relaxed text-body sm:text-lg">{block.text}</p>
  }
  if (block.type === 'h2') {
    return <h2 className="mt-10 font-display text-2xl font-bold text-heading sm:text-3xl">{block.text}</h2>
  }
  if (block.type === 'h3') {
    return <h3 className="mt-6 font-display text-xl font-semibold text-heading">{block.text}</h3>
  }
  if (block.type === 'ul') {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-body">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  if (block.type === 'ol') {
    return (
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-body">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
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
                <th key={h} className="px-4 py-3 font-semibold">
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
                    {cell}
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
  return null
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) return <Navigate to="/blog" replace />

  const related = getRelatedPosts(post.slug)
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]
  const faqs = post.faqs || []
  const jsonLd = [
    organizationSchema(),
    breadcrumbSchema(crumbs),
    articleSchema(post),
    faqs.length ? faqSchema(faqs) : null,
  ]

  return (
    <>
      <SEO
        title={post.title}
        description={post.description}
        path={`/blog/${post.slug}`}
        image={post.image}
        type="article"
        keywords={post.keywords.join(', ')}
        publishedTime={post.publishedAt}
        modifiedTime={post.updatedAt}
        author={post.author}
        jsonLd={jsonLd}
      />

      <article className="pb-20 pt-10">
        <div className="container-app max-w-3xl">
          <Breadcrumbs items={crumbs} />

          <header>
            <div className="flex flex-wrap items-center gap-3 text-sm text-body">
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {post.category}
              </span>
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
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
              alt={post.imageAlt || post.title}
              className="aspect-[16/9] w-full object-cover"
              width="1200"
              height="675"
            />
            {post.imageCaption && (
              <figcaption className="border-t border-line bg-surface px-4 py-3 text-sm text-body">
                {post.imageCaption}
              </figcaption>
            )}
          </figure>

          <div className="prose-shansofts mt-10 space-y-5">
            {post.content.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>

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
                <Link
                  to="/services/web-development"
                  className="font-medium text-brand-700 hover:underline"
                >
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
                <Link to="/uae" className="font-medium text-brand-700 hover:underline">
                  UAE / Dubai
                </Link>
              </li>
              <li>
                <Link to="/pakistan" className="font-medium text-brand-700 hover:underline">
                  Pakistan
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
          <section className="container-app mt-16">
            <h2 className="font-display text-2xl font-bold text-heading">Related articles</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.06}>
                  <Link
                    to={`/blog/${r.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-line bg-white transition hover:border-brand-300 hover:shadow-card"
                  >
                    <img
                      src={r.image}
                      alt={r.title}
                      className="aspect-[16/10] w-full object-cover transition group-hover:scale-[1.02]"
                      loading="lazy"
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
