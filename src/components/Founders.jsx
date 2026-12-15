import Reveal from './Reveal'
import { founders } from '../data/founders'

// Paanch founders = paanch brand colours
const colors = [
  'bg-electric text-white',
  'bg-coral text-midnight',
  'bg-mint text-midnight',
  'bg-sunny text-midnight',
  'bg-lavender text-midnight',
]

function initials(name) {
  const parts = name.trim().split(/\s+/)
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function Founders() {
  return (
    <section className="mt-24" aria-labelledby="founders-title">
      <Reveal>
        <h2 id="founders-title" className="text-3xl font-extrabold sm:text-4xl">
          The People Behind the Pixels
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
          FivePixelStudio is brought together by Sayed Asgar, Abdul Quadir Qureshi, Aavez Khan, Mohammad Ayaaz
          Sheikh, and Aaquib Sheikh. Together, we share an interest in creating mobile games and bringing our
          ideas to players.
        </p>
      </Reveal>

      <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
        {founders.map((f, i) => (
          <li key={f.name}>
            <Reveal delay={i * 0.08}>
              <div className="glass h-full rounded-3xl p-6 text-center">
                {f.photo ? (
                  <img
                    src={f.photo}
                    alt={f.name}
                    width="96"
                    height="96"
                    loading="lazy"
                    className="mx-auto h-24 w-24 rounded-2xl object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className={`mx-auto flex h-24 w-24 items-center justify-center rounded-2xl font-display text-3xl font-extrabold ${colors[i % colors.length]}`}
                  >
                    {initials(f.name)}
                  </div>
                )}
                <h3 className="mt-4 text-base font-bold">{f.name}</h3>
                {f.role && <p className="mt-1 text-sm text-lavender">{f.role}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}