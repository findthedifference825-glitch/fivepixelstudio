import { useParams } from 'react-router-dom'
import LegalDoc from '../components/LegalDoc'
import NotFound from './NotFound'
import { games } from '../data/games'
import { gamePrivacy, gameTerms } from '../data/legal'

export default function GameLegal({ type }) {
  const { slug } = useParams()
  const game = games.find((g) => g.slug === slug)
  if (!game) return <NotFound />

  const isPrivacy = type === 'privacy'
  return (
    <LegalDoc
      eyebrow={game.title}
      title={`${game.title} ${isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}`}
      sections={isPrivacy ? gamePrivacy(game) : gameTerms(game)}
    />
  )
}