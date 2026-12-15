import { useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ContactEmail from '../components/ContactEmail'
import NotFound from './NotFound'
import { games } from '../data/games'
import usePageTitle from '../hooks/usePageTitle'

export default function GameSupport() {
  const { slug } = useParams()
  const game = games.find((g) => g.slug === slug)
  usePageTitle(game ? `${game.title} Support` : '', game?.supportIntro)

  if (!game) return <NotFound />

  const t = game.title
  const faqs = [
    {
      q: `Why does ${t} crash or fail to open?`,
      a: (
        <>
          Try closing the game and opening it again. Check that your Android device has enough free storage and is
          up to date. If the issue continues, contact <ContactEmail /> with your device details.
        </>
      ),
    },
    {
      q: `How can I report a bug in ${t}?`,
      a: (
        <>
          Please email <ContactEmail /> with a description of the issue. Include your device model, Android
          version, and a screenshot or screen recording if possible.
        </>
      ),
    },
    {
      q: `Why is ${t} running slowly?`,
      a: (
        <>
          Close other running apps, check your device storage, and restart your phone. If the game remains slow,
          contact <ContactEmail /> with your device details.
        </>
      ),
    },
    {
      q: `How can I contact ${t} support?`,
      a: (
        <>
          You can reach our support team at <ContactEmail />. Please include the game name, a clear description of
          your issue, and any helpful screenshots.
        </>
      ),
    },
    {
      q: `Where can I find ${t}?`,
      a: game.playStoreUrl ? (
        <>
          {t} is available on{' '}
          <a
            href={game.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lavender underline underline-offset-4 hover:text-white"
          >
            Google Play
          </a>
          .
        </>
      ) : (
        <>
          {t} is an upcoming Android game and is not published yet. Follow FivePixelStudio for release updates.
          The official Google Play Store link will be added here when available.
        </>
      ),
    },
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <PageHeader eyebrow={t} title={`${t} Support`} text={game.supportIntro} />

      <div className="glass rounded-3xl p-7">
        <h2 className="text-xl font-bold">Contact support</h2>
        <p className="mt-2 text-white/70">
          Email us at <ContactEmail /> and mention <strong>{t}</strong> in your subject line.
        </p>
      </div>

      <h2 className="mb-4 mt-12 text-2xl font-bold">Frequently asked questions</h2>
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="glass rounded-2xl p-5">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-3 text-white/70">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}