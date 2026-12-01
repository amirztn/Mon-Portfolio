import { useMemo, useState } from 'react'
import { projects } from '../data/profile'
import type { Project, ProjectCategory } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'
import Carousel from '../components/Carousel'
import GitHubRepos from '../components/GitHubRepos'
import ProjectCover from '../components/ProjectCover'
import ProjectModal from '../components/ProjectModal'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { ArrowRightIcon } from '../components/Icons'

type Filter = 'Tous' | ProjectCategory

export default function Portfolio() {
  usePageTitle('Portfolio')
  const [filter, setFilter] = useState<Filter>('Tous')
  const [selected, setSelected] = useState<Project | null>(null)

  const filters = useMemo<Filter[]>(() => ['Tous', ...Array.from(new Set(projects.map((p) => p.category)))], [])
  const visible = filter === 'Tous' ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <section className="container-page py-14 sm:py-20">
        <SectionTitle
          eyebrow="Portfolio"
          title="Mes projets"
          subtitle="Réalisations personnelles et académiques. Clique sur un projet pour en voir le détail."
        />
        <div className="mt-10">
          <Carousel projects={projects} onSelect={setSelected} />
        </div>
      </section>

      <section className="container-page pb-16 sm:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Tous les projets</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  filter === f
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.id} delay={i * 60}>
              <article className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl">
                <ProjectCover project={project} className="h-44" />
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                    {project.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((s) => (
                      <span key={s} className="badge">
                        {s}
                      </span>
                    ))}
                  </div>
                  <button type="button" onClick={() => setSelected(project)} className="btn-secondary mt-5 w-full">
                    En savoir plus <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="container-page">
          <SectionTitle
            eyebrow="GitHub"
            title="Dépôts récents"
            subtitle="Chargés en direct depuis l'API GitHub."
          />
          <div className="mt-8">
            <GitHubRepos />
          </div>
        </div>
      </section>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
