import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import AnimatedLogo from './AnimatedLogo'

const SESSION_KEY = 'mfc_intro_seen'

// Mini floating bakery treats for the intro animation (NO TILT, pure floating entrance)
const introTreats = [
  { img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&q=80', name: 'Cake', top: '15%', left: '8%', color: '#EC4899', delay: 0.2 },
  { img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300&q=80', name: 'Croissant', top: '18%', right: '10%', color: '#FACC15', delay: 0.35 },
  { img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=300&q=80', name: 'Pastry', bottom: '20%', left: '12%', color: '#38BDF8', delay: 0.5 },
  { img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&q=80', name: 'Doughnut', bottom: '22%', right: '12%', color: '#EC4899', delay: 0.65 },
]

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
    }, 3400)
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
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          onClick={dismiss}
        >
          {/* Subtle static ambient background glows (NO ROTATION) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.15) 0%, transparent 70%)', filter: 'blur(60px)' }}
            />
            <div
              className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.18) 0%, transparent 70%)', filter: 'blur(70px)' }}
            />
            <div
              className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)', filter: 'blur(60px)' }}
            />
          </div>

          {/* Flying Bakery Elements in Intro (Straight, Floating gracefully into view) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden hidden sm:block">
            {introTreats.map((treat, idx) => (
              <motion.div
                key={treat.name}
                className="absolute flex flex-col items-center select-none"
                style={{
                  top: treat.top,
                  left: treat.left,
                  right: treat.right,
                  bottom: treat.bottom,
                }}
                initial={{
                  opacity: 0,
                  scale: 0.4,
                  y: idx % 2 === 0 ? -60 : 60,
                }}
                animate={{
                  opacity: [0, 1, 1],
                  scale: [0.4, 1, 0.96],
                  y: [idx % 2 === 0 ? -60 : 60, 0, idx % 2 === 0 ? -12 : 12],
                }}
                transition={{
                  duration: 2.8,
                  ease: 'easeInOut',
                  delay: treat.delay,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              >
                <div
                  className="rounded-full overflow-hidden p-1 shadow-2xl backdrop-blur-md"
                  style={{
                    width: 78,
                    height: 78,
                    border: `2px solid ${treat.color}`,
                    background: 'rgba(15, 23, 42, 0.85)',
                    boxShadow: `0 0 20px ${treat.color}66`,
                  }}
                >
                  <img src={treat.img} alt={treat.name} className="w-full h-full object-cover rounded-full" />
                </div>
                <span
                  className="mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-poppins font-black uppercase tracking-wider"
                  style={{ backgroundColor: treat.color, color: treat.color === '#FACC15' ? '#0F172A' : '#FFFFFF' }}
                >
                  {treat.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Centerpiece Kinetic Typography Logo Entrance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-5 text-center"
          >
            <AnimatedLogo variant="full" size={260} animate={true} colorScheme="light" />

            {/* Glowing Tri-Color Track */}
            <motion.div
              className="h-1 rounded-full shadow-lg"
              style={{
                background: 'linear-gradient(90deg, #FACC15, #EC4899, #38BDF8)',
                boxShadow: '0 0 14px rgba(236,72,153,0.6)',
                width: 200,
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6, ease: 'easeOut' }}
            />

            {/* Tagline */}
            <motion.p
              className="text-xs sm:text-sm font-poppins font-bold text-slate-300 tracking-widest uppercase text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
            >
              <span className="text-yellow-400">30+ Years</span>
              <span className="text-slate-600 mx-2">·</span>
              <span className="text-pink-400">Thagarapuvalasa</span>
              <span className="text-slate-600 mx-2">·</span>
              <span className="text-sky-400">Food Court &amp; Bakery</span>
            </motion.p>
          </motion.div>

          <motion.button
            type="button"
            onClick={dismiss}
            className="relative z-10 mt-8 text-xs font-poppins font-bold tracking-wider text-slate-300 hover:text-white py-1.5 px-6 rounded-full border border-pink-500/50 hover:border-yellow-400 bg-slate-900/80 transition-all shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Enter Food Court →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default BrandIntro
