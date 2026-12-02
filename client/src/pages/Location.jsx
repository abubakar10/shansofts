import { Link, Navigate, useLocation } from 'react-router-dom'
import { FiArrowRight, FiCheck, FiMapPin } from 'react-icons/fi'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import Breadcrumbs from '../components/Breadcrumbs'
import FaqAccordion from '../components/FaqAccordion'
import { getLocation, locationList } from '../data/locations'
import { blogPosts } from '../data/blog'
import {
  breadcrumbSchema,
  faqSchema,
  locationServiceSchema,
  organizationSchema,
} from '../utils/seo'

export default function Location() {
  const { pathname } = useLocation()
  const slug = pathname.replace(/^\//, '').toLowerCase()
  const location = getLocation(slug)

  if (!location) return <Navigate to="/" replace />

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: location.shortName, path: location.path },
  ]

  const relatedPosts = blogPosts
    .filter(
      (p) =>
        p.category === location.shortName ||
        p.keywords?.some((k) =>
          k.toLowerCase().includes(location.shortName.toLowerCase()) ||
          k.toLowerCase().includes(location.slug) ||
          (location.slug === 'uae' && k.toLowerCase().includes('dubai')),
        ),
    )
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
        locale={location.slug === 'uae' ? 'en_AE' : 'en_US'}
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
          <Breadcrumbs items={crumbs} />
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
                  alt={`${location.name} software development market`}
                  className="aspect-[4/3] w-full object-cover"
                  width="800"
                  height="600"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-app">
          <SectionHeading
            eyebrow="Services"
            title={`Software & IT services for ${location.shortName} companies`}
            subtitle={`From MVP to enterprise platforms — engineered for ${location.name} buyers who need clarity, speed and ownership.`}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {location.services.map((service, i) => (
              <Reveal key={service} delay={(i % 3) * 0.06}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-white p-5">
                  <FiCheck className="mt-0.5 shrink-0 text-brand-600" />
                  <p className="text-sm font-medium text-heading">{service}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-app">
          <SectionHeading
            eyebrow="Why Shansofts"
            title={`Why ${location.shortName} teams choose us`}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {location.why.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.08}>
                <article className="h-full rounded-2xl border border-line bg-surface p-6">
                  <h2 className="font-display text-xl font-semibold text-heading">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-body">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-brand-50">
        <div className="container-app">
          <SectionHeading
            eyebrow="Industries"
            title={`Industries we support in ${location.shortName}`}
          />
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
                        alt={post.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        width="640"
                        height="400"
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
                      <Link
                        to={`/blog/${post.slug}`}
                        className="mt-4 text-sm font-semibold text-brand-600"
                      >
                        Read more →
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link to="/blog" className="btn-ghost">
                View all articles <FiArrowRight />
              </Link>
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
            <SectionHeading eyebrow="Also serving" title="Other markets we help" />
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {otherMarkets.map((market) => (
                <Link key={market.slug} to={market.path} className="btn-ghost">
                  {market.shortName} software development <FiArrowRight />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  )
}
