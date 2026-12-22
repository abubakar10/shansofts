import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import Breadcrumbs from '../components/Breadcrumbs'
import SeoHub from '../components/SeoHub'
import { services } from '../data/services'
import { locationList } from '../data/locations'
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
        description="Software development services from Shansofts: custom software, web and MERN apps, mobile, AWS DevOps, AI automation and ecommerce, delivered remotely for the USA, UK, Australia and Europe."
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
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            eyebrow="Our services"
            title="Software development services with clear scope"
            subtitle="Custom software, web and MERN, mobile, cloud, AI and ecommerce, each scoped so founders and IT leaders can approve a budget with confidence."
          />
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-body sm:text-base">
            <p>
              Buyers comparing a custom software development company or looking to hire MERN stack developers
              rarely want a vague capability list. They want outcomes: a SaaS MVP, a mobile launch, a portal that
              replaces spreadsheets, or AWS DevOps that stops Friday-night firefighting. Shansofts structures
              each service around those intents for clients in the{' '}
              <Link to="/usa" className="font-semibold text-brand-700 hover:underline">USA</Link>,{' '}
              <Link to="/uk" className="font-semibold text-brand-700 hover:underline">UK</Link>,{' '}
              <Link to="/australia" className="font-semibold text-brand-700 hover:underline">Australia</Link> and{' '}
              <Link to="/europe" className="font-semibold text-brand-700 hover:underline">Europe</Link>. See our{' '}
              <Link to="/portfolio" className="font-semibold text-brand-700 hover:underline">
                live portfolio
              </Link>{' '}
              for proof.
            </p>
            <p>
              Every engagement includes discovery, written scope, staging demos and IP ownership in your accounts —
              whether you need React Native development services, an AI software development company partner, or
              ecommerce development for online sellers in every market we serve. Prefer a guide first? Read the{' '}
              <Link
                to="/blog/how-to-hire-web-developer-usa"
                className="font-semibold text-brand-700 hover:underline"
              >
                USA web developer hiring guide
              </Link>{' '}
              or the{' '}
              <Link
                to="/blog/how-to-choose-a-custom-software-development-company-2026"
                className="font-semibold text-brand-700 hover:underline"
              >
                software partner buying checklist
              </Link>
              . Each service below also has a dedicated page (for example{' '}
              <Link
                to="/services/web-development"
                className="font-semibold text-brand-700 hover:underline"
              >
                web development company services
              </Link>
              ).
            </p>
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
