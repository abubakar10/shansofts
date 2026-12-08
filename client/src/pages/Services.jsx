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
import { breadcrumbSchema, organizationSchema, serviceListSchema } from '../utils/seo'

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
    'software development company Dubai',
    'software development company USA',
    'software house Lahore',
  ].join(', ')

  return (
    <>
      <SEO
        title="Software Development Services | Custom, Web, Mobile & AI"
        description="Shansofts software development services: custom software development company work, hire MERN stack developers, React Native apps, AWS DevOps, AI automation and ecommerce — for USA, UAE and Pakistan buyers."
        path="/services"
        keywords={allKeywords}
        jsonLd={[organizationSchema(), breadcrumbSchema(crumbs), serviceListSchema(services)]}
      />

      <section className="relative py-16 sm:py-20">
        <div className="container-app">
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            eyebrow="Our services"
            title="Software development services that help you close deals"
            subtitle="Mid-volume commercial offerings — custom software, web/MERN, mobile, cloud, AI and ecommerce — scoped so founders and IT leaders can approve budgets with confidence."
          />
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-body sm:text-base">
            <p>
              Buyers comparing a custom software development company or looking to hire MERN stack developers
              rarely want a vague capability list. They want outcomes: a SaaS MVP, a mobile launch, a portal that
              replaces spreadsheets, or AWS DevOps that stops Friday-night firefighting. Shansofts structures
              each service around those intents for{' '}
              <Link to="/usa" className="font-semibold text-brand-700 hover:underline">
                USA
              </Link>
              ,{' '}
              <Link to="/uae" className="font-semibold text-brand-700 hover:underline">
                UAE / Dubai
              </Link>{' '}
              and{' '}
              <Link to="/pakistan" className="font-semibold text-brand-700 hover:underline">
                Pakistan
              </Link>{' '}
              markets — see our{' '}
              <Link to="/portfolio" className="font-semibold text-brand-700 hover:underline">
                live portfolio
              </Link>{' '}
              for proof.
            </p>
            <p>
              Every engagement includes discovery, written scope, staging demos and IP ownership in your accounts —
              whether you need React Native development services, an AI software development company partner, or
              ecommerce development for Gulf and US sellers.               Prefer a guide first? Read the{' '}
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
            title="Built for USA, UAE & Pakistan search intent"
            subtitle="Same engineering bar — localized pages and keywords for how each market hires."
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
        subtitle="Internal links from services to geo pages, portfolio and contact — so Google and buyers can crawl your full offer."
        links={getPageHubs('services')}
      />

      <CTASection />
    </>
  )
}
