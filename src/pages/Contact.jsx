import { Building2, Mail, MapPin } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import ContactEmail from '../components/ContactEmail'
import SocialLinks from '../components/SocialLinks'
import { site } from '../data/site'
import usePageTitle from '../hooks/usePageTitle'

export default function Contact() {
  usePageTitle(
    'Contact FivePixelStudio | Get in Touch',
    "Contact FivePixelStudio for general questions, business enquiries, and press requests. We'd be happy to hear from you.",
  )

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        text={
          <>
            For general questions, business enquiries, or press requests, contact our team at <ContactEmail />.
          </>
        }
      />

      <div className="glass space-y-6 rounded-3xl p-8">
        <div className="flex items-start gap-4">
          <Mail className="mt-1 text-mint" aria-hidden="true" />
          <div><h2 className="font-bold">Email</h2><ContactEmail /></div>
        </div>
        <div className="flex items-start gap-4">
          <Building2 className="mt-1 text-coral" aria-hidden="true" />
          <div>
            <h2 className="font-bold">Company</h2>
            {site.legalName ? site.legalName : <span className="ph">[LEGAL ENTITY NAME: PLACEHOLDER]</span>}
          </div>
        </div>
        <div className="flex items-start gap-4">
          <MapPin className="mt-1 text-sunny" aria-hidden="true" />
          <div>
            <h2 className="font-bold">Address</h2>
            {site.address ? site.address : <span className="ph">[STUDIO ADDRESS: PLACEHOLDER]</span>}
          </div>
        </div>
      </div>

      <h2 className="mb-4 mt-12 text-xl font-bold">Follow us</h2>
      <SocialLinks />
    </div>
  )
}