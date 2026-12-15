import { useEffect } from 'react'

export default function usePageTitle(title, description) {
  useEffect(() => {
    if (!title) {
      document.title = 'FivePixelStudio | Independent Mobile Game Studio'
    } else if (title.includes('FivePixelStudio')) {
      document.title = title
    } else {
      document.title = `${title} | FivePixelStudio`
    }

    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
  }, [title, description])
}