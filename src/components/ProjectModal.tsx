import { useEffect, useRef } from 'react'
import type { Project } from '../data/profile'
import ProjectCover from './ProjectCover'
import { CheckIcon, CloseIcon, ExternalIcon, GithubIcon } from './Icons'

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl animate-pop dark:bg-slate-900 sm:rounded-3xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer la fenêtre"
          className="absolute right-3 top-3 z-10 rounded-full bg-slate-900/60 p-2 text-white transition hover:bg-slate-900"
        >
          <CloseIcon />
        </button>

        <ProjectCover project={project} className="h-48 sm:h-56" />

        <div className="p-6 sm:p-8">
          <span className="badge">{project.category}</span>
          <h3 id="project-modal-title" className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <p className="mt-3 text-slate-600 dark:text-slate-400">{project.longDescription}</p>

          <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Points clés
          </h4>
          <ul className="mt-3 space-y-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="badge">
                {s}
              </span>
            ))}
          </div>

          {(project.demoUrl || project.repoUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Voir la démo <ExternalIcon className="h-4 w-4" />
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <GithubIcon className="h-4 w-4" /> Code source
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
