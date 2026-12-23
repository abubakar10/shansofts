import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import SeoHub from '../components/SeoHub'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import { projects, projectFilters, highlightOrder } from '../data/projects'
import { getPageHubs } from '../data/internalLinks'
import { breadcrumbSchema, itemListSchema, organizationSchema } from '../utils/seo'
import { site } from '../data/site'

const rankOf = (p) => {
  const i = highlightOrder.indexOf(p.slug)
  return i === -1 ? Infinity : i
}
const isHighlighted = (p) => highlightOrder.includes(p.slug)

// Grid: 3 columns on desktop, 2 on tablet, 1 on mobile.
// The first row (3 cards) of the page loads eagerly with high priority.
function ProjectGrid({ items, onOpen, eagerFirstRow = false }) {
  return (
    <motion.div layout className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {items.map((p, i) => (
          <motion.div
            key={p.slug}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <ProjectCard project={p} onOpen={onOpen} priority={eagerFirstRow && i < 3} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}

function GroupHeading({ title, children }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h2 className="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">{title}</h2>
      {children && <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">{children}</p>}
    </div>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)

  const filters = useMemo(
    () => projectFilters.filter((f) => f === 'All' || projects.some((p) => p.filter === f)),
    [],
  )

  // Highlighted projects always sort first, in the owner's order.
  const filtered = useMemo(
    () =>
      (active === 'All' ? projects : projects.filter((p) => p.filter === active))
        .slice()
        .sort((a, b) => rankOf(a) - rankOf(b)),
    [active],
  )

  const featuredGroup = filtered.filter(isHighlighted)
  const liveGroup = filtered.filter((p) => !isHighlighted(p) && p.kind === 'live')
  const demoGroup = filtered.filter((p) => !isHighlighted(p) && p.kind === 'demo')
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
        title="Portfolio | Live Client Projects & App Demos"
        description="Shansofts portfolio: live client websites, SaaS and WordPress builds, and web app demos for HR, ERP, recruiting and dashboards, delivered for clients worldwide."
        path="/portfolio"
        keywords="software development portfolio, SaaS projects, WordPress portfolio, ERP demos, web application portfolio"
        jsonLd={jsonLd}
      />

      <section className="relative pb-10 pt-16 sm:pt-20">
        <div className="container-app">
          <SectionHeading
            as="h1"
            eyebrow="Portfolio"
            title="Software development portfolio"
            subtitle="Live client websites, WordPress builds, SaaS products and web application demos, delivered for clients worldwide."
          />

          <div
            role="group"
            aria-label="Filter projects by category"
            className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {filters.map((c) => {
              const on = active === c
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(c)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 ${
                    on ? 'text-white' : 'border border-line bg-white text-body hover:border-brand-300 hover:text-brand-700'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      className="absolute inset-0 rounded-full bg-brand-600 shadow-glow"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{c}</span>
                </button>
              )
            })}
          </div>

          <p className="mt-6 text-center text-sm text-body" aria-live="polite">
            Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
            {active !== 'All' && ` in ${active}`}
            {' · '}
            {live.length} live · {demos.length} demos
          </p>
        </div>
      </section>

      {active === 'All' ? (
        <>
          {featuredGroup.length > 0 && (
            <section className="pb-16" aria-labelledby="featured-work">
              <div className="container-app">
                <GroupHeading title="Featured work">
                  Our strongest client builds across websites, business platforms and dashboards.
                </GroupHeading>
                <ProjectGrid items={featuredGroup} onOpen={setSelected} eagerFirstRow />
              </div>
            </section>
          )}

          {liveGroup.length > 0 && (
            <section className="border-t border-line bg-surface py-16">
              <div className="container-app">
                <GroupHeading title="Live websites">
                  Client and business websites currently online. Open any card for the problem, stack and live link.
                </GroupHeading>
                <ProjectGrid items={liveGroup} onOpen={setSelected} />
              </div>
            </section>
          )}

          {demoGroup.length > 0 && (
            <section className="py-16">
              <div className="container-app">
                <GroupHeading title="Web apps & SaaS demos">
                  Deployed application demos and product prototypes, clearly labelled as demos rather than commercial
                  brand sites.
                </GroupHeading>
                <ProjectGrid items={demoGroup} onOpen={setSelected} />
              </div>
            </section>
          )}
        </>
      ) : (
        filtered.length > 0 && (
          <section className="pb-16">
            <div className="container-app">
              <ProjectGrid items={filtered} onOpen={setSelected} eagerFirstRow />
            </div>
          </section>
        )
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
