import LegalDoc from '../components/LegalDoc'
import { studioPrivacy, studioTerms } from '../data/legal'

export default function StudioLegal({ type }) {
  const isPrivacy = type === 'privacy'
  return (
    <LegalDoc
      eyebrow="Studio"
      title={isPrivacy ? 'Studio Privacy Policy' : 'Studio Terms & Conditions'}
      sections={isPrivacy ? studioPrivacy : studioTerms}
    />
  )
}