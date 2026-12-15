import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Games from './pages/Games'
import GamePage from './pages/GamePage'
import GameSupport from './pages/GameSupport'
import GameLegal from './pages/GameLegal'
import Support from './pages/Support'
import Contact from './pages/Contact'
import StudioLegal from './pages/StudioLegal'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/games" element={<Games />} />
        <Route path="/games/:slug" element={<GamePage />} />
        <Route path="/games/:slug/support" element={<GameSupport />} />
        <Route path="/games/:slug/privacy" element={<GameLegal type="privacy" />} />
        <Route path="/games/:slug/terms" element={<GameLegal type="terms" />} />
        <Route path="/support" element={<Support />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<StudioLegal type="privacy" />} />
        <Route path="/terms" element={<StudioLegal type="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}