import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import SeoHub from '../components/SeoHub'
import { services } from '../data/services'
import { foreignMarkets as locationList } from '../data/locations'
import { getPageHubs } from '../data/internalLinks'
import { breadcrumbSchema, itemListSchema, organizationSchema } from '../utils/seo'

export default function Services() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]

  const allKeywords = [
    'web development company',
    'custom software development company',
    'hire MERN stack developers',
    'React Native development services',
    'WordPress development services',
    'AI software development company',
    'cloud DevOps services',
    'ecommerce development company',
    'UI UX design agency',
    'software development company USA',
    'software development company UK',
    'software development company Australia',
  ].join(', ')

  return (
    <>
      <SEO
        title="Software Development Services: Custom, Web & AI"
        description="Software development services: custom software, web and MERN apps, mobile apps, AWS DevOps, AI and ecommerce, delivered for the USA, UK, Australia and Europe."
        path="/services"
        keywords={allKeywords}
        pageType="CollectionPage"
        jsonLd={[
          organizationSchema(),
          breadcrumbSchema(crumbs),
          itemListSchema({
            name: 'Shansofts software development services',
            items: services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
          }),
        ]}
      />

      <section className="relative py-16 sm:py-20">
        <div className="container-app">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">Our services</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-heading text-balance sm:text-5xl">
              Software development services with clear scope
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-body [text-wrap:pretty] sm:text-lg">
              Custom software, web, mobile, cloud, AI and ecommerce. Every project starts with a free consultation and
              a written scope, and you own the code.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                Get a free quote <FiArrowRight aria-hidden="true" />
              </Link>
              <Link to="/portfolio" className="btn-ghost">
                See our work
              </Link>
            </div>
            <nav aria-label="Markets we serve" className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-body">Serving</span>
              {locationList.map((loc) => (
                <Link
                  key={loc.slug}
                  to={loc.path}
                  className="rounded-full border border-line bg-white px-3 py-1 font-medium text-heading transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  {loc.shortName}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container-app grid gap-6 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal key={service.slug} delay={(i % 2) * 0.08} scale>
                <motion.article
                  id={service.slug}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="card group flex h-full scroll-mt-28 flex-col gap-4 hover:border-brand-300 hover:shadow-card-hover"
                >
                  <div className="flex gap-5">
                    <div className="shrink-0 text-brand-600">
                      <Icon size={28} strokeWidth={1.75} />
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-semibold text-heading">{service.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-body">{service.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((f) => (
                      <span
                        key={f}
                        className="rounded-full border border-line bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                  {service.outcomes && (
                    <ul className="space-y-2 border-t border-line pt-4">
                      {service.outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2 text-sm text-body">
                          <FiCheck className="mt-0.5 shrink-0 text-brand-600" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  )}
                  {service.keywords && (
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-line pt-4">
                      {service.keywords.slice(0, 4).map((kw) => (
                        <span key={kw} className="text-xs font-medium text-brand-700">
                          #{kw.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>
                  )}
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    View {service.title} <FiArrowRight />
                  </Link>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-app">
          <SectionHeading
            eyebrow="Markets"
            title="Software services for the USA, UK, Australia and Europe"
            subtitle="The same engineering standard in every market, with local hours and buying context."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {locationList.map((loc) => (
              <Link
                key={loc.slug}
                to={loc.path}
                className="rounded-2xl border border-line bg-white p-5 transition hover:border-brand-300 hover:shadow-card"
              >
                <h3 className="font-display text-lg font-semibold text-heading">{loc.shortName}</h3>
                <p className="mt-2 text-sm text-body line-clamp-3">{loc.heroSub}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Explore {loc.shortName} <FiArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SeoHub
        title="Related markets, guides & next steps"
        subtitle="Explore our market pages, portfolio and contact options."
        links={getPageHubs('services')}
      />

      <CTASection />
    </>
  )
}
