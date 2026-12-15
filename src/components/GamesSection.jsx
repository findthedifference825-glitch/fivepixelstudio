import Reveal from './Reveal'
import GameCard from './GameCard'
import { games } from '../data/games'

export default function GamesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6" aria-labelledby="games-title">
      <Reveal>
        <p className="mb-3 eyebrow">Our games</p>
        <h2 id="games-title" className="max-w-3xl text-3xl font-extrabold sm:text-5xl">
          Meet Our Upcoming <span className="text-lavender">Mobile Games</span>
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-white/70">
          Two Android puzzle games are in the works. More details are coming soon.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((g, i) => (
          <Reveal key={g.slug} delay={i * 0.1}>
            <GameCard game={g} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}