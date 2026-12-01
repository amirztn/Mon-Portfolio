import { Link } from 'react-router-dom'
import { interests, languages, profile, qualities, skillGroups, skillLevels, timeline } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'
import ProfilePhoto from '../components/ProfilePhoto'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import SkillBar from '../components/SkillBar'
import Timeline from '../components/Timeline'
import { ArrowRightIcon, DownloadIcon } from '../components/Icons'

export default function About() {
  usePageTitle('À propos')

  return (
    <>
      {/* Bio */}
      <section className="container-page py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[320px_1fr]">
          <Reveal>
            <ProfilePhoto className="mx-auto aspect-[4/5] w-full max-w-xs" />
          </Reveal>
          <Reveal delay={100}>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              À propos
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">Ingénieur Cloud & DevOps en formation</p>

            <div className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {qualities.map((q) => (
                <span key={q} className="badge">
                  {q}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <DownloadIcon className="h-4 w-4" /> Télécharger mon CV
              </a>
              <Link to="/#contact" className="btn-secondary">
                Me contacter
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Compétences */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="container-page">
          <SectionTitle
            eyebrow="Compétences"
            title="Mes outils et technologies"
            subtitle="Des badges pour les technologies utilisées, des barres pour mon niveau estimé."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 60}>
                <article className="card h-full p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <span aria-hidden="true">{group.icon}</span> {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="badge">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="card p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Niveau estimé</h3>
              <div className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
                {skillLevels.map((s) => (
                  <SkillBar key={s.name} name={s.name} level={s.level} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Parcours */}
      <section className="container-page py-14 sm:py-20">
        <SectionTitle eyebrow="Parcours" title="Études et expériences" />
        <div className="mt-10 max-w-3xl">
          <Timeline items={timeline} />
        </div>
      </section>

      {/* Langues et centres d'intérêt */}
      <section className="container-page pb-16 sm:pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="card h-full p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white">🗣️ Langues</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {languages.map((l) => (
                  <span key={l} className="badge">
                    {l}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
          <Reveal delay={100}>
            <article className="card h-full p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white">✨ Centres d'intérêt</h3>
              <ul className="mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                {interests.map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal className="mt-12 text-center">
          <Link to="/portfolio" className="btn-primary">
            Voir mes projets <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </>
  )
}
