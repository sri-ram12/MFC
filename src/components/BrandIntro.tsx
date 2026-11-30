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
    }, 3200)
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
          {/* Vivid rotating tri-color conic glow behind everything */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'conic-gradient(from 0deg at 50% 50%, rgba(250,204,21,0.18) 0deg, rgba(236,72,153,0.22) 120deg, rgba(56,189,248,0.18) 240deg, rgba(250,204,21,0.18) 360deg)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          />

          {/* Triple-Color ambient blobs — VIVID opacity */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-1/4 left-1/5 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.45) 0%, transparent 70%)', filter: 'blur(40px)' }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
            />
            <motion.div
              className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.5) 0%, transparent 70%)', filter: 'blur(50px)' }}
              animate={{ scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
            <motion.div
              className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.45) 0%, transparent 70%)', filter: 'blur(40px)' }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
          </div>

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <AnimatedLogo variant="full" size={260} animate={true} colorScheme="light" />

            {/* Animated tri-color line with glow */}
            <motion.div
              className="h-1.5 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #FACC15, #EC4899, #38BDF8)',
                boxShadow: '0 0 20px rgba(236,72,153,0.7), 0 0 40px rgba(56,189,248,0.4)',
                width: 220,
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }}
            />

            {/* Tagline */}
            <motion.p
              className="text-sm font-poppins font-semibold text-slate-300 tracking-widest uppercase text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <span className="text-yellow-400">30+ Years</span>
              <span className="text-slate-500 mx-2">·</span>
              <span className="text-pink-400">Thagarapuvalasa</span>
              <span className="text-slate-500 mx-2">·</span>
              <span className="text-sky-400">Multi-Cuisine</span>
            </motion.p>
          </motion.div>

          <motion.button
            type="button"
            onClick={dismiss}
            className="relative z-10 mt-10 text-xs font-poppins font-bold tracking-widest uppercase py-2 px-6 rounded-full border border-pink-500/60 hover:border-sky-400 bg-slate-950/70 transition-all"
            style={{ color: '#FACC15' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            whileHover={{ scale: 1.05 }}
          >
            Enter MFC →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default BrandIntro
