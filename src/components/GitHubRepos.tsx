import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { ExternalIcon, GithubIcon, StarIcon } from './Icons'
import Reveal from './Reveal'

interface Repo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  fork: boolean
  updated_at: string
}

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; repos: Repo[] }

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })

/** Affiche les dépôts publics les plus récents via l'API GitHub. */
export default function GitHubRepos({ limit = 6 }: { limit?: number }) {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=30`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json() as Promise<Repo[]>
      })
      .then((data) => {
        const repos = data.filter((r) => !r.fork).slice(0, limit)
        setState({ status: 'ready', repos })
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setState({ status: 'error' })
      })
    return () => controller.abort()
  }, [limit])

  if (state.status === 'loading') {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Chargement des dépôts">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="card h-32 animate-pulse bg-slate-100 dark:bg-slate-900" />
        ))}
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <p className="card p-6 text-sm text-slate-600 dark:text-slate-400">
        Impossible de charger les dépôts GitHub pour le moment.{' '}
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand-600 underline dark:text-brand-400"
        >
          Voir mon profil GitHub
        </a>
        .
      </p>
    )
  }

  if (state.repos.length === 0) {
    return <p className="text-sm text-slate-600 dark:text-slate-400">Aucun dépôt public à afficher.</p>
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {state.repos.map((repo, i) => (
        <Reveal key={repo.id} delay={i * 60}>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="card group flex h-full flex-col p-5 hover:-translate-y-1 hover:border-brand-500 hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <GithubIcon className="h-4 w-4 shrink-0" />
                <span className="break-all">{repo.name}</span>
              </h3>
              <ExternalIcon className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-brand-500" />
            </div>
            <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
              {repo.description ?? 'Pas de description.'}
            </p>
            <div className="mt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              {repo.language && <span className="badge">{repo.language}</span>}
              <span className="inline-flex items-center gap-1">
                <StarIcon className="h-3.5 w-3.5" /> {repo.stargazers_count}
              </span>
              <span className="ml-auto">{formatDate(repo.updated_at)}</span>
            </div>
          </a>
        </Reveal>
      ))}
    </div>
  )
}
