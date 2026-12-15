import { Link } from 'react-router-dom'
import { Briefcase, FileText, LifeBuoy, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { games } from '../data/games'
import usePageTitle from '../hooks/usePageTitle'

export default function Support() {
  usePageTitle(
    'Game Support | FivePixelStudio',
    'Find support information, troubleshooting tips, and contact details for FivePixelStudio and its upcoming mobile games.',
  )
  const card = 'glass flex items-center gap-3 rounded-2xl p-5 font-medium transition-colors hover:bg-white/10'

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-32 sm:px-6">
      <PageHeader
        eyebrow="Support"
        title="We're Here to Help"
        text="Have a question about FivePixelStudio or our games? Send us a message and we'll be glad to hear from you."
      />

      <h2 className="mb-4 text-2xl font-bold">Game support</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {games.map((g) => (
          <Link key={g.slug} to={`/games/${g.slug}/support`} className={card}>
            <LifeBuoy className="text-lavender" size={22} aria-hidden="true" /> {g.title} Support
          </Link>
        ))}
      </div>

      <h2 className="mb-4 mt-12 text-2xl font-bold">Studio</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/contact" className={card}><Briefcase className="text-lavender" size={22} aria-hidden="true" /> Contact & Business Enquiries</Link>
        <Link to="/privacy" className={card}><ShieldCheck className="text-lavender" size={22} aria-hidden="true" /> Studio Privacy Policy</Link>
        <Link to="/terms" className={card}><FileText className="text-lavender" size={22} aria-hidden="true" /> Studio Terms & Conditions</Link>
      </div>
    </div>
  )
}