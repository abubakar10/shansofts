import { useState } from 'react'
import { FiArrowUpRight, FiGlobe, FiLock } from 'react-icons/fi'
import { imageSrcSet, SIZES } from '../utils/images'

function hostFromUrl(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

// Minimal browser frame: thin top bar with three dots and the domain, then a 16:10 screenshot.
// Shared by the homepage grid and the Portfolio page.
function BrowserFrame({ project, priority }) {
  const [failed, setFailed] = useState(false)
  const Icon = project.icon || FiGlobe
  const host = project.url ? hostFromUrl(project.url) : ''
  const showPhoto = Boolean(project.image) && !failed

  return (
    <div className="border-b border-line bg-surface">
      <div className="flex h-9 items-center gap-3 px-4" aria-hidden="true">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </div>
        <span className="flex-1 truncate pr-[3.25rem] text-center text-[11px] font-medium text-body">
          {host || project.title}
        </span>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-white">
        {showPhoto ? (
          <img
            src={project.image}
            srcSet={imageSrcSet(project.image)}
            sizes={SIZES.card}
            alt={project.imageAlt || `${project.title} website built by Shansofts`}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02]"
            width={1200}
            height={750}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchpriority={priority ? 'high' : 'auto'}
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-brand-50 via-brand-100/60 to-white px-6">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-600 shadow-[0_10px_24px_-12px_rgba(22,163,74,0.5)] ring-1 ring-brand-200">
              <Icon size={26} aria-hidden="true" />
            </span>
            <span className="max-w-full truncate font-display text-sm font-semibold text-heading">
              {host || project.title}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Shared project card (homepage + Portfolio).
 * `onOpen` adds a "Details" button (Portfolio modal). `priority` eager-loads the screenshot.
 */
export default function ProjectCard({ project, onOpen, priority = false }) {
  const isDemo = project.kind === 'demo'
  const visitLabel = isDemo ? 'Open demo' : 'Visit live site'
  const tech = project.tech.slice(0, 3)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(17,24,39,0.05),0_14px_32px_-20px_rgba(17,24,39,0.22)] transition-[transform,box-shadow] duration-300 ease-out motion-safe:hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(17,24,39,0.06),0_26px_50px_-22px_rgba(17,24,39,0.32)]">
      <BrowserFrame project={project} priority={priority} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-700">{project.category}</p>

        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-heading text-balance">{project.title}</h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-body text-pretty">{project.description}</p>

        <ul className="mb-5 mt-4 flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <li
              key={t}
              className="rounded-md bg-surface px-2 py-1 text-[11px] font-medium leading-none text-body ring-1 ring-inset ring-line"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${visitLabel}: ${project.title} (opens in a new tab)`}
              className="inline-flex items-center gap-1 rounded-md text-sm font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              {visitLabel}
              <FiArrowUpRight size={15} aria-hidden="true" className="transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-body">
              <FiLock size={12} aria-hidden="true" /> Private project
            </span>
          )}

          {onOpen && (
            <button
              type="button"
              onClick={() => onOpen(project)}
              aria-label={`View details for ${project.title}`}
              className="rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-heading transition-[color,border-color] duration-200 ease-out hover:border-brand-300 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 active:scale-[0.97]"
            >
              Details
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
