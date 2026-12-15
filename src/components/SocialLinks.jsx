import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { site } from '../data/site'

export default function SocialLinks() {
  const active = site.socials.filter((s) => s.url)

  if (active.length === 0) {
    return <p className="text-sm text-white/50">Social links coming soon.</p>
  }

  return (
    <ul className="flex flex-wrap gap-3">
      {active.map((s) => (
        <li key={s.name}>
          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/90 hover:bg-white/10"
          >
            {s.name}
            <ExternalLink size={14} aria-hidden="true" />
          </motion.a>
        </li>
      ))}
    </ul>
  )
}