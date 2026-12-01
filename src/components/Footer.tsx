import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons'

export default function Footer() {
  const social = 'rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-brand-600 dark:hover:bg-slate-800 dark:hover:text-brand-400'

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} {profile.name}. Tous droits réservés.
        </p>
        <div className="flex items-center gap-1">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={social}>
            <GithubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={social}>
            <LinkedinIcon />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Envoyer un e-mail" className={social}>
            <MailIcon />
          </a>
        </div>
        <Link to="/" className="text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400">
          Retour à l'accueil
        </Link>
      </div>
    </footer>
  )
}
