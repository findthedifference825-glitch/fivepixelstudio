import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-coral">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">Oops! This page wandered off.</h1>
      <p className="mt-4 text-white/65">The page you are looking for doesn&apos;t exist or has moved.</p>
      <Link to="/" className="btn-primary mt-8">Back to Home</Link>
    </div>
  )
}