import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import AnimatedLogo from './AnimatedLogo'

const SESSION_KEY = 'mfc_intro_seen'

const BrandIntro = () => {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem(SESSION_KEY)
  })

  useEffect(() => {
    if (!visible) return
    if (shouldReduceMotion) {
      sessionStorage.setItem(SESSION_KEY, '1')
      setVisible(false)
      return
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, '1')
      setVisible(false)
    }, 2800)
    return () => window.clearTimeout(timer)
  }, [visible, shouldReduceMotion])

  const dismiss = () => {
    sessionStorage.setItem(SESSION_KEY, '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 text-white px-4 overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          onClick={dismiss}
        >
          {/* Subtle static ambient background glows (NO ROTATION) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.12) 0%, transparent 70%)', filter: 'blur(50px)' }}
            />
            <div
              className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.14) 0%, transparent 70%)', filter: 'blur(60px)' }}
            />
            <div
              className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)', filter: 'blur(50px)' }}
            />
          </div>

          {/* Smooth Fade & Slide-In Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative z-10 flex flex-col items-center gap-5"
          >
            <AnimatedLogo variant="full" size={240} animate={true} colorScheme="light" />

            {/* Elegant Tri-Color Expanding Line */}
            <motion.div
              className="h-1 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #EAB308, #DB2777, #0284C7)',
                width: 180,
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 0.85 }}
              transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
            />

            {/* Brand Heritage Tagline */}
            <motion.p
              className="text-xs sm:text-sm font-poppins font-medium text-slate-400 tracking-widest uppercase text-center"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <span className="text-yellow-400/90">30+ Years</span>
              <span className="text-slate-600 mx-2">·</span>
              <span className="text-pink-400/90">Thagarapuvalasa</span>
              <span className="text-slate-600 mx-2">·</span>
              <span className="text-sky-400/90">Food Court &amp; Bakery</span>
            </motion.p>
          </motion.div>

          <motion.button
            type="button"
            onClick={dismiss}
            className="relative z-10 mt-8 text-xs font-poppins font-semibold tracking-wider text-slate-400 hover:text-white py-1.5 px-5 rounded-full border border-slate-800 hover:border-slate-600 bg-slate-900/60 transition-all"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            Skip Intro →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default BrandIntro
