import { Outlet } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollManager from './ScrollManager'

export default function Layout() {
  const { theme, toggle } = useTheme()

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="contenu" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
