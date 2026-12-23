import { Link, Navigate, useLocation } from 'react-router-dom'
import { FiArrowRight, FiCheck, FiMapPin } from 'react-icons/fi'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import FaqAccordion from '../components/FaqAccordion'
import SeoHub from '../components/SeoHub'
import { getLocation, foreignMarkets as locationList } from '../data/locations'
import { blogPosts } from '../data/blog'
import { getPageHubs } from '../data/internalLinks'
import {
  breadcrumbSchema,
  faqSchema,
  locationServiceSchema,
  organizationSchema,
} from '../utils/seo'
import { imageSrcSet, SIZES } from '../utils/images'

export default function Location() {
  const { pathname } = useLocation()
  const slug = pathname.replace(/^\//, '').toLowerCase()
  const location = getLocation(slug)

  if (!location) return <Navigate to="/" replace />

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: location.shortName, path: location.path },
  ]

  const marketTerms = {
    usa: ['usa', 'united states', 'american'],
    uk: ['uk', 'london', 'britain', 'united kingdom', 'england', 'gdpr'],
    australia: ['australia', 'sydney', 'melbourne', 'brisbane', 'essential eight'],
    europe: ['europe', 'eu', 'gdpr', 'germany', 'netherlands', 'ireland', 'nearshore', 'nis2'],
    pakistan: ['offshore', 'outsourcing', 'mern'],
  }
  const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const needles = [
    ...new Set(
      [location.shortName, location.slug, location.name, ...(location.cities || []).slice(0, 3), ...(marketTerms[location.slug] || [])]
        .filter(Boolean)
        .map((n) => String(n).toLowerCase()),
    ),
  ]
  const needlePatterns = needles.map((n) => new RegExp(`\\b${escapeRegex(n)}\\b`))

  const relatedPosts = blogPosts
    .filter((p) => {
      const hay = `${p.category} ${(p.keywords || []).join(' ')} ${p.title}`.toLowerCase()
      return needlePatterns.some((re) => re.test(hay))
    })
    .slice(0, 3)

  const otherMarkets = locationList.filter((l) => l.slug !== location.slug)

  return (
    <>
      <SEO
        title={location.title}
        description={location.description}
        path={location.path}
        keywords={location.keywords}
        image={location.image}
        imageAlt={location.imageAlt}
        imageWidth={1200}
        imageHeight={750}
        locale={location.locale || 'en_US'}
        jsonLd={[
          organizationSchema(),
          locationServiceSchema(location),
          breadcrumbSchema(crumbs),
          faqSchema(location.faqs),
        ]}
      />

      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(22,163,74,0.08),_transparent_55%)]" />
        <div className="container-app relative">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
                <FiMapPin /> Serving {location.shortName}
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-heading sm:text-4xl lg:text-5xl">
                {location.headline}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-body sm:text-lg">{location.heroSub}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">
                  Get a free consultation <FiArrowRight />
                </Link>
                <Link to="/services" className="btn-ghost">
                  View services
                </Link>
                <Link to="/portfolio" className="btn-ghost">
                  See portfolio
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {location.cities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-line bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
            <Reveal direction="left">
              <div className="overflow-hidden rounded-3xl border border-line shadow-soft">
                <img
                  src={location.image}
                  srcSet={imageSrcSet(location.image)}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={location.imageAlt || `${location.name} software development company`}
                  className="aspect-[16/10] w-full object-cover"
                  width="1200"
                  height="750"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-14">
        <div className="container-app max-w-3xl space-y-5">
          {location.intro?.map((para) => (
            <p key={para.slice(0, 48)} className="text-base leading-relaxed text-body">
              {para}
            </p>
          ))}
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Services & keywords buyers search"
            title={`What we deliver for ${location.shortName} clients`}
            subtitle="Mid-volume commercial services mapped to how founders and IT leaders actually search before they hire."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {location.services.map((service, i) => (
              <Reveal key={service.title} delay={(i % 2) * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                  <h3 className="font-display text-xl font-semibold text-heading">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">{service.text}</p>
                  {service.keywords?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-medium text-brand-800"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                  {service.href && (
                    <Link
                      to={service.href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                      View service page <FiArrowRight />
                    </Link>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-app">
          <SectionHeading
            eyebrow="Pricing"
            title="How pricing works"
            subtitle={`There is no fixed price list. Every ${location.shortName} project is quoted on its own scope, integrations and timeline.`}
          />
          <ol className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
            {[
              {
                title: 'Free consultation',
                text: 'Tell us what you want to build. We ask about users, features, integrations and deadlines.',
              },
              {
                title: 'Written scope & fixed quote',
                text: 'You get a clear scope for the first release with a fixed quote, so you know the cost before work starts.',
              },
              {
                title: 'Pay by milestone',
                text: 'Work is delivered in milestones with demos. You pay as each agreed milestone is completed.',
              },
            ].map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.06)]">
                <span className="font-display text-sm font-semibold tabular-nums text-brand-600">0{i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-heading">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body [text-wrap:pretty]">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Get a free quote <FiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {(location.timezone || location.compliance?.length > 0) && (
        <section className="section bg-white">
          <div className="container-app">
            <SectionHeading
              eyebrow="Time zones & compliance"
              title={`Working hours and data rules for ${location.shortName} buyers`}
              subtitle="How delivery fits local working hours, and which privacy and security obligations shape the build from day one."
            />
            {location.timezone && (
              <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-brand-200 bg-brand-50 p-6">
                <h3 className="font-display text-lg font-semibold text-heading">{location.timezone.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{location.timezone.text}</p>
              </div>
            )}
            {location.compliance?.length > 0 && (
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {location.compliance.map((item, i) => (
                  <Reveal key={item.title} delay={(i % 2) * 0.06}>
                    <article className="h-full rounded-2xl border border-line bg-surface p-6">
                      <h3 className="font-display text-lg font-semibold text-heading">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">{item.text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <section className="section bg-surface">
        <div className="container-app">
          <SectionHeading
            eyebrow="Cities & areas"
            title={`Where we support ${location.shortName} teams`}
            subtitle="City and borough/area coverage so local searches and “near me” commercial intent map to a real page."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {location.areas?.map((area, i) => (
              <Reveal key={area.region} delay={(i % 2) * 0.06}>
                <div className="rounded-2xl border border-line bg-white p-6">
                  <h3 className="font-display text-lg font-semibold text-heading">{area.region}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {area.places.map((place) => (
                      <li
                        key={place}
                        className="rounded-full border border-line bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800"
                      >
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-app">
          <SectionHeading eyebrow="How we work" title="A delivery process built to close deals" />
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {location.process?.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05}>
                <li className="h-full rounded-2xl border border-line bg-surface p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600">Step {i + 1}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-heading">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-brand-50">
        <div className="container-app">
          <SectionHeading eyebrow="Use cases" title={`Projects ${location.shortName} buyers hire us for`} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {location.useCases?.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.06}>
                <article className="flex h-full gap-3 rounded-2xl border border-brand-200 bg-white p-6">
                  <FiCheck className="mt-1 shrink-0 text-brand-600" />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-heading">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-app">
          <SectionHeading eyebrow="Why Shansofts" title={`Why ${location.shortName} teams choose us`} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {location.why.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.08}>
                <article className="h-full rounded-2xl border border-line bg-surface p-6">
                  <h3 className="font-display text-xl font-semibold text-heading">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-app">
          <SectionHeading eyebrow="Industries" title={`Industries we support in ${location.shortName}`} />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {location.industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-medium text-brand-800"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="section bg-white">
          <div className="container-app">
            <SectionHeading
              eyebrow="Guides"
              title={`${location.shortName} software buying guides`}
              subtitle="Practical articles to help you hire, scope and ship with less risk."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {relatedPosts.map((post, i) => (
                <Reveal key={post.slug} delay={i * 0.06}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:border-brand-300 hover:shadow-card">
                    <Link to={`/blog/${post.slug}`} className="aspect-[16/10] overflow-hidden">
                      <img
                        src={post.image}
                        srcSet={imageSrcSet(post.image)}
                        sizes={SIZES.card}
                        alt={post.imageAlt || post.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                        width="1200"
                        height="750"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                        {post.category}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold text-heading">
                        <Link to={`/blog/${post.slug}`} className="hover:text-brand-700">
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-2 flex-1 text-sm text-body">{post.excerpt}</p>
                      <Link to={`/blog/${post.slug}`} className="mt-4 text-sm font-semibold text-brand-600">
                        Read more →
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-surface section">
        <div className="container-app">
          <SectionHeading eyebrow="FAQ" title={`${location.shortName} FAQ`} />
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion items={location.faqs} />
          </div>
        </div>
      </section>

      {otherMarkets.length > 0 && (
        <section className="section bg-white">
          <div className="container-app text-center">
            <SectionHeading eyebrow="Also serving" title="Other markets we serve" />
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {otherMarkets.map((market) => (
                <Link key={market.slug} to={market.path} className="btn-ghost">
                  {market.shortName} software development <FiArrowRight />
                </Link>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-xl text-sm text-body">
              Compare delivery models on{' '}
              <Link to="/services" className="font-semibold text-brand-700 hover:underline">
                services
              </Link>
              , review{' '}
              <Link to="/portfolio" className="font-semibold text-brand-700 hover:underline">
                live projects
              </Link>
              , or read{' '}
              <Link to="/blog" className="font-semibold text-brand-700 hover:underline">
                buying guides
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      <SeoHub
        title={`${location.shortName} — related services, guides & markets`}
        subtitle="Topic-cluster links that connect this geo page to services, blogs and sister markets."
        links={getPageHubs(location.slug)}
      />

      <CTASection />
    </>
  )
}
