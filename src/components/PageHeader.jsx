export default function PageHeader({ eyebrow, title, text }) {
  return (
    <header className="mb-12 max-w-3xl">
      {eyebrow && (
        <p className="mb-3 eyebrow">{eyebrow}</p>
      )}
      <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
      {text && <p className="mt-4 text-lg text-white/70">{text}</p>}
    </header>
  )
}