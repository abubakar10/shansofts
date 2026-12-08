import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import Breadcrumbs from '../components/Breadcrumbs'
import SeoHub from '../components/SeoHub'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import { projects, projectFilters } from '../data/projects'
import { getPageHubs } from '../data/internalLinks'
import { breadcrumbSchema, organizationSchema } from '../utils/seo'
import { site } from '../data/site'

function ProjectGrid({ items, onOpen }) {
  return (
    <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {items.map((p) => (
          <motion.div
            key={p.slug}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCard project={p} onOpen={onOpen} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const filters = useMemo(
    () => projectFilters.filter((f) => f === 'All' || projects.some((p) => p.filter === f)),
    [],
  )

  const filtered = active === 'All' ? projects : projects.filter((p) => p.filter === active)
  const live = filtered.filter((p) => p.kind === 'live')
  const demos = filtered.filter((p) => p.kind === 'demo')

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
  ]

  const jsonLd = [
    organizationSchema(),
    breadcrumbSchema(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Shansofts Portfolio',
      url: `${site.domain}/portfolio`,
      description:
        'Live client websites and deployed full-stack application demos by Shansofts across SaaS, WordPress, ERP and booking systems.',
      hasPart: projects
        .filter((p) => p.url)
        .map((p) => ({
          '@type': 'CreativeWork',
          name: p.title,
          about: p.category,
          url: p.url,
          description: p.description,
        })),
    },
  ]

  return (
    <>
      <SEO
        title="Portfolio | Live Projects & Web App Demos"
        description="Explore Shansofts portfolio: live client sites (SaaS, WordPress, healthcare, legal, booking) plus deployed web application demos for HR, ERP, recruiting and dashboards."
        path="/portfolio"
        keywords="software development portfolio, SaaS projects, WordPress portfolio, ERP demos, bus booking platform, full stack developer portfolio"
        jsonLd={jsonLd}
      />

      <section className="relative py-16 sm:py-20">
        <div className="container-app">
          <Breadcrumbs items={crumbs} />
          <SectionHeading
            as="h1"
            eyebrow="Portfolio"
            title="Real projects. Clear delivery."
            subtitle="Live production websites and deployed application demos that show full-stack capability — with filters so you can scan by WordPress, SaaS, ERP, booking systems and more."
          />

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {filters.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === c ? 'text-white' : 'border border-line bg-white text-body hover:text-brand-600'
                }`}
              >
                {active === c && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-brand-600"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{c}</span>
              </button>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-body">
            Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
            {active !== 'All' && ` in ${active}`}
            {' · '}
            {live.length} live · {demos.length} demos
          </p>
        </div>
      </section>

      {live.length > 0 && (
        <section className="pb-10">
          <div className="container-app">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold text-heading">Live Production Projects</h2>
              <p className="mt-2 max-w-2xl text-sm text-body">
                Client and business websites currently online — open any card for the problem, stack and live link.
              </p>
            </div>
            <ProjectGrid items={live} onOpen={setSelected} />
          </div>
        </section>
      )}

      {demos.length > 0 && (
        <section className="border-t border-line bg-surface py-14 pb-8">
          <div className="container-app">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold text-heading">Web Applications &amp; SaaS Projects</h2>
              <p className="mt-2 max-w-2xl text-sm text-body">
                Deployed application demos and product prototypes. Clearly labeled as demos — not commercial brand
                sites.
              </p>
            </div>
            <ProjectGrid items={demos} onOpen={setSelected} />
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <section className="pb-16">
          <p className="container-app text-center text-sm text-body">No projects in this category yet.</p>
        </section>
      )}

      <SeoHub
        title="From portfolio to proposal"
        subtitle="Explore services, market pages and guides after reviewing the work."
        links={getPageHubs('portfolio')}
      />

      <CTASection />
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  )
}
