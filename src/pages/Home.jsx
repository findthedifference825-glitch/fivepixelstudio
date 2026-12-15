import Hero from '../components/Hero'
import Intro from '../components/Intro'
import GamesSection from '../components/GamesSection'
import SocialSection from '../components/SocialSection'
import usePageTitle from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle(
    'FivePixelStudio | Tiny Pixels. Big Play.',
    'Meet FivePixelStudio, an independent studio creating colourful mobile games and Android puzzle experiences. Our first games are coming soon.',
  )
  return (
    <>
      <Hero />
      <Intro />
      <GamesSection />
      <SocialSection />
    </>
  )
}