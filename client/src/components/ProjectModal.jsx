import { useEffect } from 'react'
import { getLenis } from './SmoothScroll'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiExternalLink, FiLock, FiBriefcase, FiCheckCircle, FiTag } from 'react-icons/fi'
import ProjectThumb from './ProjectThumb'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    getLenis()?.stop()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      getLenis()?.start()
    }
  }, [project, onClose])

  const isDemo = project?.kind === 'demo'
  const ctaLabel = isDemo ? 'Open Demo Application' : 'View Live Project'

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-heading/50 backdrop-blur-sm" onClick={onClose} aria-hidden />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-heading shadow-md transition hover:bg-white hover:text-brand-600"
              aria-label="Close"
            >
              <FiX size={18} />
            </button>

            <ProjectThumb project={project} className="h-48 w-full shrink-0 sm:h-56" showShine={false} />

            <div className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8" data-lenis-prevent>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  <FiTag size={11} /> {project.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    project.url
                      ? isDemo
                        ? 'bg-surface text-body'
                        : 'bg-brand-50 text-brand-700'
                      : 'bg-surface text-body'
                  }`}
                >
                  {project.url ? (
                    <>
                      <span className={`h-1.5 w-1.5 rounded-full ${isDemo ? 'bg-amber-500' : 'bg-brand-600'}`} />
                      {isDemo ? 'Deployed demo' : 'Live production'}
                    </>
                  ) : (
                    <>
                      <FiLock size={11} /> Private Project
                    </>
                  )}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold text-heading">{project.title}</h2>
              <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-body">
                <FiBriefcase size={14} className="text-brand-600" /> {project.role}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-body">{project.description}</p>

              {project.problem && (
                <div className="mt-5 rounded-2xl border border-line bg-surface p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-body">Business problem</h3>
                  <p className="mt-2 text-sm leading-relaxed text-heading">{project.problem}</p>
                </div>
              )}

              {isDemo && (
                <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
                  This is a deployed application / product demonstration — not presented as a public commercial
                  brand site.
                </p>
              )}

              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-body">Technologies</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-line bg-surface px-3 py-1 text-xs font-medium text-heading"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-body">Key Features</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-body">
                      <FiCheckCircle className="shrink-0 text-brand-600" size={15} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="shrink-0 border-t border-line bg-surface p-4 sm:px-8">
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                  {ctaLabel} <FiExternalLink size={16} />
                </a>
              ) : (
                <span className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-white px-6 py-3 text-sm font-semibold text-body">
                  <FiLock size={15} /> This project is private and has no public demo
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
