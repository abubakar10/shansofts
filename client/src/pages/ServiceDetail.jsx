import { Link, Navigate, useParams } from 'react-router-dom'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import FaqAccordion from '../components/FaqAccordion'
import SeoHub from '../components/SeoHub'
import CTASection from '../components/CTASection'
import { getServiceBySlug, services } from '../data/services'
import { serviceDepth } from '../data/serviceLandings'
import { blogPosts } from '../data/blog'
import { projects } from '../data/projects'
import { getHubPosts, getPageHubs, marketHubs } from '../data/internalLinks'
import {
  breadcrumbSchema,
  faqSchema,
  organizationSchema,
  servicePageSchema,
} from '../utils/seo'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) return <Navigate to="/services" replace />

  const Icon = service.icon
  const landing = service.landing || {}
  const depth = serviceDepth[service.slug] || {}
  const path = `/services/${service.slug}`
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path },
  ]
  const seoTitle = landing.seoTitle || `${service.title} Services`
  const seoDescription =
    landing.seoDescription ||
    `${service.description.slice(0, 140)}${service.description.length > 140 ? '…' : ''}`
  const faqs = depth.faqs || landing.faqs || []
  const process = landing.process || [
    { title: 'Discovery', text: 'Clarify goals, users, constraints and success metrics before writing code.' },
    { title: 'Scope & estimate', text: 'Written milestones, assumptions and a realistic timeline you can approve.' },
    { title: 'Build in sprints', text: 'Visible progress in your repos with staging demos every release cycle.' },
    { title: 'Launch & handoff', text: 'Production deploy, documentation and optional retainer for iteration.' },
  ]
  const depthPosts = (depth.blogs || [])
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter(Boolean)
    .map((p) => ({ to: `/blog/${p.slug}`, label: p.title, blurb: p.excerpt }))
  const relatedPosts = depthPosts.length ? depthPosts : getHubPosts({ serviceSlug: service.slug, limit: 3 })
  const otherServices = (depth.related?.length
    ? depth.related.map((slug) => services.find((s) => s.slug === slug))
    : services.filter((s) => s.slug !== service.slug).slice(0, 4)
  ).filter(Boolean)
  const relatedProjects = (landing.relatedProjectSlugs || [])
    .map((projectSlug) => projects.find((p) => p.slug === projectSlug))
    .filter(Boolean)
  const tech = landing.tech || []
  const engagement = landing.engagement || []
  const hubLinks = [
    ...marketHubs,
    { to: '/portfolio', label: 'Live portfolio', blurb: 'Client sites and product demos' },
    {
      to: '/blog/how-to-hire-web-developer-usa',
      label: 'How to hire a web developer (USA)',
      blurb: 'Buyer checklist before you sign',
    },
    { to: '/contact', label: 'Free consultation', blurb: 'Tell us what you want to build' },
    ...getPageHubs('services').slice(0, 2),
  ].filter((l, i, arr) => arr.findIndex((x) => x.to === l.to) === i)

  const jsonLd = [
    organizationSchema(),
    breadcrumbSchema(crumbs),
    servicePageSchema(service),
    faqs.length ? faqSchema(faqs) : null,
  ]

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        path={path}
        keywords={(service.keywords || []).join(', ')}
        jsonLd={jsonLd}
      />

      {/* Hero: headline + CTAs left, "at a glance" card right. Long copy lives in the Overview below. */}
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(22,163,74,0.08),_transparent_55%)]" />
        <div className="container-app relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
              <Icon aria-hidden="true" size={14} strokeWidth={2} />
              {landing.eyebrow || 'Service'}
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-heading text-balance sm:text-5xl">
              {landing.h1 || service.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-body [text-wrap:pretty] sm:text-lg">
              {landing.subtitle || service.short}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                Get a free quote <FiArrowRight aria-hidden="true" />
              </Link>
              <Link to="/portfolio" className="btn-ghost">
                See our work
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-body">
              {['Free consultation', 'Written scope & fixed quote', 'You own the code'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <FiCheck aria-hidden="true" className="shrink-0 text-brand-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_40px_-12px_rgba(20,83,45,0.18)] ring-1 ring-black/5 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon aria-hidden="true" size={22} strokeWidth={1.75} />
                </span>
                <h2 className="font-display text-lg font-semibold text-heading">What you get</h2>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.features.map((f) => (
                  <span key={f} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                    {f}
                  </span>
                ))}
              </div>
              {service.outcomes && (
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {service.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2.5 text-sm text-body">
                      <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-brand-600" />
                      {o}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Overview: the answer-first summary (for search & AI answers) plus the detail copy. */}
      <section className="section bg-white pb-0 sm:pb-0 lg:pb-0">
        <div className="container-app grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-heading text-balance sm:text-3xl">
              {`About our ${service.title} service`}
            </h2>
            {depth.answer && (
              <p className="mt-5 text-lg leading-relaxed text-heading [text-wrap:pretty]">{depth.answer}</p>
            )}
            <div className="mt-5 space-y-4 text-base leading-relaxed text-body [text-wrap:pretty]">
              {(landing.intro || [service.description]).filter(Boolean).map((para) => (
                <p key={para.slice(0, 48)}>{para}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-surface p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-heading">Ideal for</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-body">
                {(
                  landing.idealFor || [
                    'Founders and product owners who need a production-ready build partner',
                    'Teams replacing spreadsheets or fragile point tools',
                    'Buyers in the USA, UK, Australia and Europe who want clear English communication and IP ownership',
                  ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {depth.deliverables && (
        <section className="section bg-white">
          <div className="container-app grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-heading">What we deliver</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-body sm:text-base">
                {depth.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <FiCheck className="mt-1 shrink-0 text-brand-600" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-heading">Working with clients in your market</h2>
              <p className="mt-5 text-sm leading-relaxed text-body sm:text-base">
                Shansofts is remote-first. Choose the market page closest to your business for local context on hours, buying norms and data rules.
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  ['/usa', 'Custom software for the USA', 'US business hours overlap'],
                  ['/uk', 'Custom software for the UK', 'UK hours and UK GDPR awareness'],
                  ['/australia', 'Custom software for Australia', 'Australian time-zone overlap'],
                  ['/europe', 'Custom software for Europe', 'European hours and GDPR awareness'],
                ].map(([to, label, blurb]) => (
                  <li key={to}>
                    <Link to={to} className="block rounded-xl border border-line bg-surface p-4 hover:border-brand-300">
                      <span className="font-semibold text-heading">{label}</span>
                      <span className="mt-1 block text-xs text-body">{blurb}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="section bg-surface">
        <div className="container-app max-w-4xl">
          <SectionHeading
            eyebrow="Process"
            title={landing.processTitle || 'How engagement works'}
            subtitle="Discovery first, then milestones you can demo — not black-box delivery."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {process.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Step {i + 1}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-heading">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {landing.sections?.length > 0 && (
        <section className="section bg-white">
          <div className="container-app max-w-3xl space-y-8">
            {landing.sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-2xl font-bold text-heading">{section.title}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-body">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 sm:p-8">
              <p className="font-display text-xl font-semibold text-heading">
                {landing.ctaTitle || 'Ready to scope this service?'}
              </p>
              <p className="mt-2 text-sm text-body">
                {landing.ctaBody ||
                  'Share your goals and constraints — we respond with a clear next step, not a generic pitch deck.'}
              </p>
              <Link to="/contact" className="btn-primary mt-4 inline-flex">
                Discuss your project <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>
      )}

      {(tech.length > 0 || engagement.length > 0) && (
        <section className="section bg-surface">
          <div className="container-app grid gap-6 md:grid-cols-2">
            {tech.length > 0 && (
              <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-heading">Technology stack</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {engagement.length > 0 && (
              <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-heading">Engagement models</h2>
                <ul className="mt-4 space-y-3 text-sm text-body">
                  {engagement.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <FiCheck className="mt-0.5 shrink-0 text-brand-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="section bg-white">
          <div className="container-app">
            <SectionHeading
              eyebrow="Proof"
              title="Relevant portfolio work"
              subtitle="Live client sites and labeled demos from our portfolio — no invented case studies."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.05}>
                  <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-heading">{project.title}</h3>
                      {project.kind === 'demo' && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                          Demo
                        </span>
                      )}
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-body line-clamp-4">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech?.slice(0, 4).map((t) => (
                        <span key={t} className="text-xs font-medium text-brand-700">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-600 hover:text-brand-700"
                        >
                          Visit site
                        </a>
                      )}
                      <Link to="/portfolio" className="text-brand-600 hover:text-brand-700">
                        Full portfolio
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedPosts.length > 0 && (
        <section className="section bg-surface">
          <div className="container-app">
            <SectionHeading
              eyebrow="Guides"
              title="Related buying guides"
              subtitle="Read before you hire — then convert the conversation into a scoped engagement."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {relatedPosts.map((post, i) => (
                <Reveal key={post.to} delay={i * 0.06}>
                  <Link
                    to={post.to}
                    className="block h-full rounded-2xl border border-line bg-white p-5 transition hover:border-brand-300 hover:shadow-card"
                  >
                    <h3 className="font-display text-base font-semibold text-heading hover:text-brand-700">
                      {post.label}
                    </h3>
                    <p className="mt-2 text-sm text-body line-clamp-3">{post.blurb}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="section bg-white">
          <div className="container-app max-w-3xl">
            <SectionHeading eyebrow="FAQ" title={`${service.title} FAQ`} />
            <div className="mt-10">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </section>
      )}

      <section className="section bg-surface">
        <div className="container-app">
          <SectionHeading eyebrow="More services" title="Related capabilities" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="rounded-2xl border border-line bg-white p-5 transition hover:border-brand-300"
              >
                <h3 className="font-display text-base font-semibold text-heading">{s.title}</h3>
                <p className="mt-2 text-sm text-body line-clamp-2">{s.short}</p>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-body">
            <Link to="/services" className="font-semibold text-brand-700 hover:underline">
              View all services
            </Link>
          </p>
        </div>
      </section>

      <SeoHub
        title="Markets, portfolio & next steps"
        subtitle="Move from service research to a real project conversation."
        links={hubLinks}
      />

      <CTASection />
    </>
  )
}
