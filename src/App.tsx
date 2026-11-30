import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BrandIntro from './components/BrandIntro'
import { FloatingWhatsApp } from './components/WhatsAppButton'
import MobileQuickAccess from './components/MobileQuickAccess'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Gallery from './pages/Gallery'
import About from './pages/About'

const ScrollManager = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

const AppRoutes = () => {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <BrandIntro />
      <ScrollManager />
      <div className="min-h-screen flex flex-col bg-stone-50 overflow-x-hidden w-full max-w-[100vw]">
        <Navbar />
        <div className="flex-1 pb-16 lg:pb-0">
          <AppRoutes />
        </div>
        <Footer />
        <FloatingWhatsApp />
        <MobileQuickAccess />
      </div>
    </BrowserRouter>
  )
}

export default App
