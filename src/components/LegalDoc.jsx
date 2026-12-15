import PageHeader from './PageHeader'
import usePageTitle from '../hooks/usePageTitle'

// Jab sab placeholders bhar do aur legal review ho jaye, isse false kar dena
const SHOW_DRAFT_NOTICE = true

function Highlight({ text }) {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith('[') ? (
      <span key={i} className="ph">{part}</span>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

export default function LegalDoc({ eyebrow, title, sections }) {
  usePageTitle(title)

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <PageHeader eyebrow={eyebrow} title={title} />
      <p className="-mt-8 mb-8 text-white/60">
        <Highlight text="Last updated: [DATE]" />
      </p>

      {SHOW_DRAFT_NOTICE && (
        <div className="mb-10 rounded-2xl border border-sunny/40 bg-sunny/10 p-5 text-sm text-sunny">
          <strong>Draft template.</strong> Highlighted [placeholders] need real details. Please have this reviewed by a legal professional before publishing.
        </div>
      )}

      <div className="legal space-y-10">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p}><Highlight text={p} /></p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((li) => (
                  <li key={li}><Highlight text={li} /></li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}