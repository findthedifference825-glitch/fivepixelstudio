import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Gamepad2, Info } from 'lucide-react'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

// Paanch pixels = FivePixel
const pixels = [
  { color: 'bg-electric', pos: 'left-[6%] top-[14%]', size: 'h-12 w-12', dur: 5 },
  { color: 'bg-coral', pos: 'right-[8%] top-[8%]', size: 'h-9 w-9', dur: 6 },
  { color: 'bg-mint', pos: 'right-[2%] top-[52%]', size: 'h-14 w-14', dur: 7 },
  { color: 'bg-sunny', pos: 'left-[12%] bottom-[10%]', size: 'h-10 w-10', dur: 5.5 },
  { color: 'bg-lavender', pos: 'right-[24%] bottom-[2%]', size: 'h-8 w-8', dur: 6.5 },
]

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-32 sm:px-6">
      <motion.div
        aria-hidden="true"
        className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-electric/35 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-coral/15 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="glass mb-6 inline-block rounded-full px-4 py-1.5 text-sm text-lavender">
            Independent mobile game studio
          </motion.p>

          <motion.h1
            variants={item}
            className="glow-text text-[2.75rem] font-extrabold sm:text-6xl lg:text-7xl"
          >
            Tiny Pixels.
            <br />
            <span className="text-lavender">Big Play.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            FivePixelStudio makes playful mobile games for curious minds, quick breaks, and shared moments. Meet our
            upcoming Android puzzle games, made for everyday play.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link to="/games" className="btn-primary">
                <Gamepad2 size={18} aria-hidden="true" /> Explore Games
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link to="/about" className="btn-ghost">
                <Info size={18} aria-hidden="true" /> Meet the Studio
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto flex h-80 w-full max-w-md items-center justify-center sm:h-[26rem]" aria-hidden="true">
          <div className="absolute inset-10 rounded-full bg-electric/40 blur-3xl" />

          <motion.img
            src="/logo.png"
            alt=""
            width="240"
            height="240"
            className="relative h-48 w-48 rounded-full ring-4 ring-lavender/30 shadow-[0_0_80px_-10px_rgba(124,58,237,0.8)] sm:h-60 sm:w-60"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.7 },
              scale: { duration: 0.7 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
          />

          {pixels.map((p, i) => (
            <motion.span
              key={p.color}
              className={`absolute rounded-xl shadow-lg ${p.color} ${p.pos} ${p.size}`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1, y: [0, -14, 0], rotate: [-6, 6, -6] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.4 + i * 0.1 },
                scale: { duration: 0.5, delay: 0.4 + i * 0.1 },
                y: { duration: p.dur, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: p.dur, repeat: Infinity, ease: 'easeInOut' },
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}