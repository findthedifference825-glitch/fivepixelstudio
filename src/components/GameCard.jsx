import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Smartphone } from 'lucide-react'
import GameCover from './GameCover'

export default function GameCard({ game }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="glass group overflow-hidden rounded-3xl transition-shadow hover:shadow-[0_20px_60px_-20px_rgba(124,58,237,0.7)]"
    >
      <Link to={`/games/${game.slug}`} className="block" aria-label={`View ${game.title}`}>
        <div className="overflow-hidden">
          <GameCover
            game={game}
            className="aspect-[4/3] transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold leading-tight">{game.title}</h3>
            <span className="shrink-0 rounded-full bg-sunny/15 px-3 py-1 text-xs font-semibold text-sunny">
              {game.status}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{game.description}</p>
          <div className="mt-5 flex items-center justify-between">
            <ul className="flex flex-wrap gap-2">
              {game.platforms.map((p) => (
                <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                  <Smartphone size={12} aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
            <ArrowUpRight className="text-lavender transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={20} aria-hidden="true" />
          </div>
        </div>
      </Link>
    </motion.article>
  )
}