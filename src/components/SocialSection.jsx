import Reveal from './Reveal'
import SocialLinks from './SocialLinks'

export default function SocialSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="social-title">
      <Reveal>
        <div className="glass rounded-3xl p-8 text-center sm:p-12">
          <h2 id="social-title" className="text-2xl font-extrabold sm:text-4xl">
            Stay Close to the <span className="text-lavender">Play</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/65">
            Follow our updates and be among the first to hear when our games are ready.
          </p>
          <div className="mt-8 flex justify-center">
            <SocialLinks />
          </div>
        </div>
      </Reveal>
    </section>
  )
}