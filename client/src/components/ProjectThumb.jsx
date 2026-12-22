import { useState } from 'react'
import { FiLock } from 'react-icons/fi'

function hostFromUrl(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

// Local WebP screenshots: `<slug>.webp` (1200w) with a `<slug>-640.webp` (640w) variant.
function srcSetFor(image) {
  const small = image.replace(/\.webp$/, '-640.webp')
  return `${small} 640w, ${image} 1200w`
}

export default function ProjectThumb({ project, className = '', showShine = true }) {
  const Icon = project.icon
  const host = project.url ? hostFromUrl(project.url) : 'Private Project'
  const [failed, setFailed] = useState(false)
  const showPhoto = Boolean(project.image) && !failed

  return (
    <div className={`relative overflow-hidden bg-brand-600 ${className}`}>
      {showPhoto ? (
        <img
          src={project.image}
          srcSet={srcSetFor(project.image)}
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
          alt={project.imageAlt || `${project.title} website built by Shansofts`}
          className="absolute inset-0 h-full w-full object-cover object-top"
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-grid-slate [background-size:22px_22px] opacity-25" />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute inset-0 flex items-center justify-center pt-6">
            <Icon className="text-white/90 drop-shadow-lg" size={54} />
          </div>
        </>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-heading/50 via-transparent to-heading/20" />

      <div className="absolute inset-x-4 top-4 flex items-center gap-2 rounded-lg bg-heading/55 px-3 py-2 backdrop-blur-sm ring-1 ring-white/20">
        <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
        <span className="ml-2 flex items-center gap-1.5 truncate rounded-md bg-white/20 px-2.5 py-1 text-[11px] font-medium text-white">
          {!project.url && <FiLock size={11} className="shrink-0" />}
          <span className="truncate">{host}</span>
        </span>
      </div>

      {!showPhoto && (
        <span className="pointer-events-none absolute -bottom-4 right-3 font-display text-6xl font-bold text-white/10">
          {project.title
            .split(' ')
            .slice(0, 2)
            .map((w) => w[0])
            .join('')}
        </span>
      )}

      {showShine && (
        <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 group-hover:translate-x-full" />
      )}
    </div>
  )
}
