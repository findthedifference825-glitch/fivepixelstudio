import { Heart, Lightbulb, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import Founders from '../components/Founders'
import usePageTitle from '../hooks/usePageTitle'

const values = [
  { icon: Lightbulb, color: 'text-sunny', title: 'Creativity', text: 'We enjoy exploring fresh ideas and turning them into playful experiences.' },
  { icon: Sparkles, color: 'text-mint', title: 'Simplicity', text: 'We believe good games should feel approachable and easy to understand.' },
  { icon: Heart, color: 'text-coral', title: 'Care', text: "We give attention to the details that shape each player's experience." },
]

export default function About() {
  usePageTitle(
    'About FivePixelStudio | Our Story',
    'Get to know FivePixelStudio, our mission, vision, values, and shared interest in creating enjoyable mobile games.',
  )
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6">
      <PageHeader
        eyebrow="About us"
        title="A Small Studio With Big Ideas"
        text="FivePixelStudio is an independent mobile game studio built around a shared interest in making games. We create colourful puzzle experiences for mobile players and are preparing our first Android releases."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-3xl p-8">
            <h2 className="text-2xl font-bold">Our mission</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              Our mission is to make games that are easy to enjoy, fun to explore, and worth sharing with friends and family.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass h-full rounded-3xl p-8">
            <h2 className="text-2xl font-bold">Our vision</h2>
            <p className="mt-3 leading-relaxed text-white/70">
              Our vision is to build a creative studio with a growing collection of games that players around the world can enjoy.
            </p>
          </div>
        </Reveal>
      </div>

      <h2 className="mb-6 mt-20 text-3xl font-extrabold">What we believe</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1}>
            <div className="glass h-full rounded-3xl p-7">
              <v.icon className={v.color} size={28} aria-hidden="true" />
              <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-white/65">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Founders />
    </div>
  )
}