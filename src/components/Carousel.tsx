import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, TouchEvent } from 'react'
import type { Project } from '../data/profile'
import ProjectCover from './ProjectCover'
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons'

interface CarouselProps {
  projects: Project[]
  onSelect: (project: Project) => void
  interval?: number
}

export default function Carousel({ projects, onSelect, interval = 5000 }: CarouselProps) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const count = projects.length

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])

  // Lecture automatique, mise en pause au survol / focus
  useEffect(() => {
    if (paused || count < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval)
    return () => window.clearInterval(id)
  }, [paused, count, interval])

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') go(index - 1)
    if (e.key === 'ArrowRight') go(index + 1)
  }

  const onTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const onTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 50) go(delta < 0 ? index + 1 : index - 1)
    touchStartX.current = null
  }

  if (count === 0) return null

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="Projets à la une"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-xl dark:border-slate-800"
    >
      <div
        className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {projects.map((project, i) => (
          <div
            key={project.id}
            role="group"
            aria-roledescription="diapositive"
            aria-label={`${i + 1} sur ${count}`}
            aria-hidden={i !== index}
            className="relative min-w-full"
          >
            <ProjectCover project={project} className="h-72 sm:h-96" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <span className="badge bg-white/15 text-white ring-white/30 dark:bg-white/15 dark:text-white">
                {project.category}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
              <p className="mt-1 max-w-xl text-sm text-slate-200 sm:text-base">{project.description}</p>
              <button
                type="button"
                tabIndex={i === index ? 0 : -1}
                onClick={() => onSelect(project)}
                className="btn mt-4 bg-white text-slate-900 hover:bg-slate-100"
              >
                En savoir plus <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Projet précédent"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-slate-900 shadow transition hover:bg-white"
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Projet suivant"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-slate-900 shadow transition hover:bg-white"
          >
            <ChevronRightIcon />
          </button>
          <div className="absolute right-5 top-5 flex gap-2">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Aller au projet ${p.title}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
