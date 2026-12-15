import { Eye, Smartphone, Target } from 'lucide-react'
import Reveal from './Reveal'
import { site } from '../data/site'

const cards = [
  {
    icon: Target,
    color: 'text-coral',
    title: 'Our Mission',
    text: 'We aim to create enjoyable games that bring a little fun to everyday moments.',
  },
  {
    icon: Eye,
    color: 'text-mint',
    title: 'Our Vision',
    text: 'We want FivePixelStudio to grow into a name players recognise and enjoy around the world.',
  },
  {
    icon: Smartphone,
    color: 'text-sunny',
    title: 'What We Make',
    text: 'We create mobile puzzle games with colourful ideas, approachable play, and a focus on enjoyment.',
  },
]

export default function Intro() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6" aria-labelledby="intro-title">
      <Reveal>
        <p className="mb-3 eyebrow">Who we are</p>
        <h2 id="intro-title" className="max-w-3xl text-3xl font-extrabold sm:text-5xl">
          Meet <span className="text-lavender">FivePixelStudio</span>
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{site.intro}</p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1}>
            <div className="glass h-full rounded-3xl p-7">
              <c.icon className={c.color} size={28} aria-hidden="true" />
              <h3 className="mt-5 text-xl font-bold">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-white/65">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}