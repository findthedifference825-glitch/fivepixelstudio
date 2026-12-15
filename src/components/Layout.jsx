import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollProgress from './ScrollProgress'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    // reducedMotion="user": jinke phone/PC me "reduce motion" ON hai unke liye animations kam ho jate hain
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-deep"
        >
          Skip to content
        </a>
        <div aria-hidden="true" className="bg-cosmos pointer-events-none fixed inset-0 -z-10" />
        <ScrollProgress />
        <Navbar />
        <motion.main
          key={pathname}
          id="main"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.main>
        <Footer />
      </div>
    </MotionConfig>
  )
}