import { Link } from 'react-router-dom'
import { profile, projects, skillGroups } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'
import { useUnsplashImage } from '../hooks/useUnsplashImage'
import ContactForm from '../components/ContactForm'
import ProfilePhoto from '../components/ProfilePhoto'
import ProjectCover from '../components/ProjectCover'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { ArrowRightIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from '../components/Icons'

export default function Home() {
  usePageTitle('')
  const bg = useUnsplashImage('technology,server,code')
  const featured = projects.slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        {bg && (
          <img
            src={bg.url}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20 dark:opacity-15"
          />
        )}
        <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
        <div
          className="absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl animate-float"
          aria-hidden="true"
        />
        <div
          className="absolute -right-16 bottom-0 -z-10 h-80 w-80 rounded-full bg-cyan-400/25 blur-3xl animate-float [animation-delay:2s]"
          aria-hidden="true"
        />

        <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div className="animate-fade-up">
            <span className="badge">
              <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
              {profile.badge}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
              Bonjour, je suis{' '}
              <span className="bg-gradient-to-r from-brand-500 to-cyan-400 bg-clip-text text-transparent">
                {profile.firstName}
              </span>
            </h1>
            <p className="mt-3 text-lg font-medium text-slate-700 dark:text-slate-200 sm:text-xl">{profile.title}</p>
            <p className="mt-4 max-w-xl text-base text-slate-600 dark:text-slate-400">
              <strong className="font-semibold text-slate-800 dark:text-slate-100">{profile.tagline}</strong>{' '}
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/portfolio" className="btn-primary">
                Découvrir mes projets <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <DownloadIcon className="h-4 w-4" /> Consulter mon CV
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li>📍 {profile.location}</li>
              <li>🎓 {profile.school}</li>
              <li>🗓️ {profile.rhythm}</li>
            </ul>
          </div>

          <div className="mx-auto w-full max-w-xs animate-fade-up [animation-delay:150ms] lg:max-w-sm">
            <ProfilePhoto className="aspect-square w-full" />
          </div>
        </div>

        {bg && (
          <p className="container-page pb-3 text-right text-[11px] text-slate-500 dark:text-slate-400">
            Photo de{' '}
            <a href={bg.authorUrl} target="_blank" rel="noopener noreferrer" className="underline">
              {bg.author}
            </a>{' '}
            sur Unsplash
          </p>
        )}
      </section>

      {/* Aperçu À propos + Portfolio */}
      <section className="container-page py-16 sm:py-20">
        <SectionTitle
          eyebrow="Explorer"
          title="Ce que vous trouverez ici"
          subtitle="Deux entrées pour mieux me connaître : mon parcours et mes réalisations."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="card flex h-full flex-col p-6 hover:shadow-lg sm:p-8">
              <p className="text-3xl" aria-hidden="true">
                👤
              </p>
              <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">À propos</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">{profile.bio[0]}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {skillGroups[0].items.slice(0, 5).map((s) => (
                  <span key={s} className="badge">
                    {s}
                  </span>
                ))}
                <span className="badge">+ {skillGroups.reduce((n, g) => n + g.items.length, 0) - 5}</span>
              </div>
              <Link to="/a-propos" className="btn-secondary mt-6 self-start">
                En savoir plus <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className="card flex h-full flex-col p-6 hover:shadow-lg sm:p-8">
              <p className="text-3xl" aria-hidden="true">
                🚀
              </p>
              <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">Portfolio</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                {projects.length} projets en React, Vue, Angular, Express et Flask, du frontend à l'IoT.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {featured.map((p) => (
                  <ProjectCover key={p.id} project={p} className="aspect-video rounded-xl" />
                ))}
              </div>
              <Link to="/portfolio" className="btn-secondary mt-6 self-start">
                Voir les projets <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionTitle
              eyebrow="Contact"
              title="Construisons la suite ensemble."
              subtitle="Une offre d'alternance, un projet, une question ? Écrivez-moi, je réponds rapidement."
            />
            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-3 text-slate-700 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
                >
                  <MailIcon /> {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-slate-700 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
                >
                  <LinkedinIcon /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-slate-700 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
                >
                  <GithubIcon /> GitHub
                </a>
              </li>
            </ul>
          </div>
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  )
}
