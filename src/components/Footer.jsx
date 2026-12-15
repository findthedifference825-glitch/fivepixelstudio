import { Link } from 'react-router-dom'
import { games } from '../data/games'
import { site } from '../data/site'
import SocialLinks from './SocialLinks'

const company = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/games', label: 'Games' },
]
const help = [
  { to: '/support', label: 'Support' },
  { to: '/contact', label: 'Contact & Business' },
  { to: '/privacy', label: 'Studio Privacy Policy' },
  { to: '/terms', label: 'Studio Terms & Conditions' },
]

const linkClass = 'text-sm text-white/65 transition-colors hover:text-white'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-midnight/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="FivePixelStudio logo" width="44" height="44" loading="lazy" className="h-11 w-11 rounded-full ring-2 ring-lavender/40" />
            <span className="font-display text-lg font-bold">FivePixelStudio</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">{site.intro}</p>
        </div>

        <nav aria-label="Studio links">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-lavender">Studio</h3>
          <ul className="space-y-2">
            {company.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Games links">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-lavender">Games</h3>
          <ul className="space-y-2">
            {games.map((g) => (
              <li key={g.slug}><Link to={`/games/${g.slug}`} className={linkClass}>{g.title}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Support links">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-lavender">Support & Legal</h3>
          <ul className="space-y-2">
            {help.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-4 border-t border-white/10 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-white/50">
          © {new Date().getFullYear()} FivePixelStudio. All rights reserved.
          {site.legalName ? ` ${site.legalName}.` : ''}
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}