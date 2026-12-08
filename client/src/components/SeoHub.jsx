import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import Reveal from './Reveal'

/**
 * On-page SEO internal linking block.
 * Uses a single H2, descriptive anchors, and short blurbs — Google-friendly hub pattern.
 */
export default function SeoHub({
  title = 'Explore related pages',
  subtitle = 'Internal links to services, markets and guides that help you decide faster.',
  links = [],
  className = '',
}) {
  if (!links?.length) return null

  return (
    <section className={`section border-t border-line bg-surface ${className}`.trim()} aria-labelledby="seo-hub-heading">
      <div className="container-app">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">Keep exploring</p>
          <h2 id="seo-hub-heading" className="mt-3 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            {title}
          </h2>
          {subtitle && <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">{subtitle}</p>}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link, i) => (
            <Reveal key={`${link.to}-${link.label}`} delay={(i % 3) * 0.05}>
              <Link
                to={link.to}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition hover:border-brand-300 hover:shadow-card"
              >
                <span className="font-display text-base font-semibold text-heading group-hover:text-brand-700">
                  {link.label}
                </span>
                {link.blurb && (
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-body">{link.blurb}</span>
                )}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Open page <FiArrowRight className="transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
