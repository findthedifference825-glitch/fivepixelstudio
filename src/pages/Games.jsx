import { Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import GameCard from '../components/GameCard'
import { games } from '../data/games'
import usePageTitle from '../hooks/usePageTitle'

export default function Games() {
  usePageTitle(
    'Mobile Games | FivePixelStudio',
    'Explore upcoming Android mobile games from FivePixelStudio, including Fruit Friends and Find the Difference. Coming soon.',
  )
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6">
      <PageHeader
        eyebrow="Our Games"
        title="Meet Our Upcoming Mobile Games"
        text="Two Android puzzle games are in the works. More details are coming soon."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((g) => (
          <GameCard key={g.slug} game={g} />
        ))}
        <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 p-8 text-center text-white/55">
          <Sparkles className="mb-3 text-lavender" aria-hidden="true" />
          More games coming soon
        </div>
      </div>
    </div>
  )
}