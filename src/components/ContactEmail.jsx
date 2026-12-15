import { site } from '../data/site'

export default function ContactEmail() {
  if (!site.email) return <span className="ph">[CONTACT EMAIL: PLACEHOLDER]</span>
  return (
    <a className="text-lavender underline underline-offset-4 hover:text-white" href={`mailto:${site.email}`}>
      {site.email}
    </a>
  )
}