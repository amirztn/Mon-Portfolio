import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page introuvable')
  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="text-6xl font-extrabold text-brand-600 dark:text-brand-400">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Page introuvable</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Cette page n'existe pas ou a été déplacée.</p>
        <Link to="/" className="btn-primary mt-6">
          Retour à l'accueil
        </Link>
      </div>
    </section>
  )
}
