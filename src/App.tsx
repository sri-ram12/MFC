import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { StoreProvider, useStore } from './context/StoreContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BrandIntro from './components/BrandIntro'
import EmergencyStopScreen from './components/EmergencyStopScreen'
import { FloatingWhatsApp } from './components/WhatsAppButton'
import MobileQuickAccess from './components/MobileQuickAccess'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Admin from './pages/Admin'

const ADMIN_ROUTE = '/mfc-admin-portal'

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

const AppShell = () => {
  const location = useLocation()
  const { emergencyStop } = useStore()
  const isAdminRoute = location.pathname === ADMIN_ROUTE

  if (isAdminRoute) {
    return <Admin />
  }

  if (emergencyStop.active) {
    return <EmergencyStopScreen message={emergencyStop.message} />
  }

  return (
    <>
      <BrandIntro />
      <div className="min-h-screen flex flex-col bg-stone-50 overflow-x-hidden w-full max-w-[100vw]">
        <Navbar />
        <div className="flex-1 pb-16 lg:pb-0">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about" element={<About />} />
              <Route path={ADMIN_ROUTE} element={<Admin />} />
            </Routes>
          </AnimatePresence>
        </div>
        <Footer />
        <FloatingWhatsApp />
        <MobileQuickAccess />
      </div>
    </>
  )
}

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollManager />
        <AppShell />
      </BrowserRouter>
    </StoreProvider>
  )
}

export default App
