import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, FileText, LifeBuoy, ShieldCheck, Smartphone } from 'lucide-react'
import GameCover from '../components/GameCover'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { games } from '../data/games'
import usePageTitle from '../hooks/usePageTitle'

export default function GamePage() {
  const { slug } = useParams()
  const game = games.find((g) => g.slug === slug)
  usePageTitle(game?.seoTitle, game?.seoDescription)

  if (!game) return <NotFound />

  const base = `/games/${game.slug}`
  const resources = [
    { to: `${base}/support`, label: 'Game Support', icon: LifeBuoy },
    { to: `${base}/privacy`, label: 'Privacy Policy', icon: ShieldCheck },
    { to: `${base}/terms`, label: 'Terms & Conditions', icon: FileText },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6">
      {/* Intro */}
      <section className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 eyebrow">
            Mobile game · {game.status}
          </p>
          <h1 className="glow-text text-5xl font-extrabold sm:text-6xl">{game.title}</h1>
          <p className="mt-3 text-xl text-lavender">{game.tagline}</p>
          <p className="mt-5 leading-relaxed text-white/70">{game.longDescription}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {game.playStoreUrl ? (
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href={game.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Get it on Google Play
              </motion.a>
            ) : (
              <button type="button" disabled aria-disabled="true" className="btn-disabled">
                Coming Soon on Google Play
              </button>
            )}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Available platforms">
            {game.platforms.map((p) => (
              <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm text-white/80">
                <Smartphone size={14} aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
        </div>

        <GameCover game={game} className="aspect-square rounded-[2rem] shadow-[0_30px_80px_-30px_rgba(124,58,237,0.8)]" />
      </section>

      {/* Screenshots */}
      <section className="mt-24" aria-labelledby="shots-title">
        <Reveal>
          <h2 id="shots-title" className="text-3xl font-extrabold">Gameplay</h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {game.screenshots.length > 0
            ? game.screenshots.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${game.title} gameplay screenshot ${i + 1}`}
                  loading="lazy"
                  className="w-full rounded-2xl border border-white/10 object-cover"
                />
              ))
            : [1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="glass flex aspect-[9/16] items-center justify-center rounded-2xl p-4 text-center text-sm text-white/45"
                >
                  Screenshot {n} coming soon
                </div>
              ))}
        </div>
      </section>

      {/* Features */}
      <section className="mt-24" aria-labelledby="features-title">
        <Reveal>
          <h2 id="features-title" className="text-3xl font-extrabold">Features</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {game.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="glass flex gap-4 rounded-2xl p-6">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint/20 text-mint">
                  <Check size={18} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="mt-1 text-sm text-white/65">{f.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Support & legal */}
      <section className="mt-24" aria-labelledby="resources-title">
        <h2 id="resources-title" className="text-3xl font-extrabold">Support & Legal</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {resources.map((r) => (
            <motion.div key={r.to} whileHover={{ y: -4 }}>
              <Link to={r.to} className="glass flex items-center gap-3 rounded-2xl p-5 font-medium hover:bg-white/10">
                <r.icon className="text-lavender" size={22} aria-hidden="true" /> {r.label}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}