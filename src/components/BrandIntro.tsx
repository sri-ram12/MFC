import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import AnimatedLogo from './AnimatedLogo'

const SESSION_KEY = 'mfc_intro_seen'

/**
 * 2D Kinetic Typography & Motion Graphics (100% matched to reference video):
 * Reference choreography breakdown:
 * - Phase 1 (0.0s - 1.2s): SNAP IN - Bold typography snaps in from top & bottom.
 * - Phase 2 (1.2s - 2.5s): VERTICAL SPLIT - Words split vertically with center kinetic badge (+ / tri-color ring).
 * - Phase 3 (2.5s - 3.8s): EXPANSION & DUAL ARCH / BADGE - Kinetic circular typography orbit and snappy bakery items flying across.
 * - Phase 4 (3.8s - 5.0s): SNAP RE-CONVERGENCE - High stiffness spring snaps into final straight, thick, upright MFC centerpiece.
 */

// Kinetic bakery treats that fly in dynamically with snappy motion graphics physics
const kineticFlyingTreats = [
  {
    name: 'Celebration Cake',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=85',
    color: '#EC4899',
    startX: -180,
    endX: -20,
    startY: -120,
    endY: -40,
    size: 90,
    delay: 0.25,
  },
  {
    name: 'Butter Croissant',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=85',
    color: '#FACC15',
    startX: 180,
    endX: 30,
    startY: -140,
    endY: -50,
    size: 85,
    delay: 0.4,
  },
  {
    name: 'French Pastry',
    img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&q=85',
    color: '#38BDF8',
    startX: -190,
    endX: -40,
    startY: 130,
    endY: 45,
    size: 85,
    delay: 0.55,
  },
  {
    name: 'Glazed Donut',
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=85',
    color: '#EC4899',
    startX: 190,
    endX: 35,
    startY: 120,
    endY: 40,
    size: 80,
    delay: 0.7,
  },
]

const BrandIntro = () => {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem(SESSION_KEY)
  })

  // Phase controller: 1 -> 2 -> 3 -> 4
  const [phase, setPhase] = useState<1 | 2 | 3 | 4>(1)

  useEffect(() => {
    if (!visible) return
    if (shouldReduceMotion) {
      sessionStorage.setItem(SESSION_KEY, '1')
      setVisible(false)
      return
    }

    // Step through the exact 5-second choreography of the reference video
    const t1 = window.setTimeout(() => setPhase(2), 1200)
    const t2 = window.setTimeout(() => setPhase(3), 2500)
    const t3 = window.setTimeout(() => setPhase(4), 3800)
    const t4 = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, '1')
      setVisible(false)
    }, 5400)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
    }
  }, [visible, shouldReduceMotion])

  const dismiss = () => {
    sessionStorage.setItem(SESSION_KEY, '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 text-white px-4 overflow-hidden select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          onClick={dismiss}
        >
          {/* Subtle Ambient Brand Atmosphere */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.18) 0%, transparent 70%)', filter: 'blur(70px)' }}
            />
            <div
              className="absolute top-1/3 right-1/4 w-[420px] h-[420px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)', filter: 'blur(80px)' }}
            />
            <div
              className="absolute bottom-1/4 left-1/3 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 70%)', filter: 'blur(70px)' }}
            />
          </div>

          {/* Dynamic 2D Flying Bakery Treats (Kinetic Motion Graphics Snap) */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
            {kineticFlyingTreats.map((treat) => (
              <motion.div
                key={treat.name}
                className="absolute flex flex-col items-center"
                initial={{
                  x: treat.startX * 2.5,
                  y: treat.startY * 2.5,
                  scale: 0.2,
                  opacity: 0,
                }}
                animate={
                  phase >= 2 && phase < 4
                    ? {
                        x: treat.endX * 3.2,
                        y: treat.endY * 3.2,
                        scale: 1,
                        opacity: 1,
                      }
                    : phase >= 4
                    ? {
                        x: treat.startX * 3.5,
                        y: treat.startY * 3.5,
                        scale: 0.2,
                        opacity: 0,
                      }
                    : {
                        x: treat.startX * 2.5,
                        y: treat.startY * 2.5,
                        scale: 0.2,
                        opacity: 0,
                      }
                }
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 24,
                  delay: treat.delay,
                }}
              >
                <div
                  className="rounded-full overflow-hidden p-1 shadow-2xl backdrop-blur-md"
                  style={{
                    width: treat.size,
                    height: treat.size,
                    border: `2.5px solid ${treat.color}`,
                    background: 'rgba(15, 23, 42, 0.9)',
                    boxShadow: `0 0 24px ${treat.color}88`,
                  }}
                >
                  <img src={treat.img} alt={treat.name} className="w-full h-full object-cover rounded-full" />
                </div>
                <span
                  className="mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-poppins font-black uppercase tracking-wider shadow-lg"
                  style={{
                    backgroundColor: treat.color,
                    color: treat.color === '#FACC15' ? '#0F172A' : '#FFFFFF',
                  }}
                >
                  {treat.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* ── KINETIC TYPOGRAPHY CONTAINER ── */}
          <div className="relative z-10 flex flex-col items-center justify-center min-h-[320px] max-w-xl w-full">
            {/* PHASE 1: Kinetic Snap In (Bold Upright Center Text) */}
            {phase === 1 && (
              <motion.div
                key="phase1"
                initial={{ opacity: 0, scaleY: 1.6, scaleX: 0.85, y: -40 }}
                animate={{ opacity: 1, scaleY: 1, scaleX: 1, y: 0 }}
                exit={{ opacity: 0, scaleY: 0.7, y: 30 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                className="flex flex-col items-center"
              >
                <div className="flex items-center tracking-tight leading-none gap-2 sm:gap-3">
                  <span
                    className="font-poppins font-black text-6xl sm:text-8xl select-none"
                    style={{ color: '#FACC15', textShadow: '0 0 25px rgba(250,204,21,0.7)' }}
                  >
                    M
                  </span>
                  <span
                    className="font-poppins font-black text-6xl sm:text-8xl select-none"
                    style={{ color: '#EC4899', textShadow: '0 0 25px rgba(236,72,153,0.7)' }}
                  >
                    F
                  </span>
                  <span
                    className="font-poppins font-black text-6xl sm:text-8xl select-none"
                    style={{ color: '#38BDF8', textShadow: '0 0 25px rgba(56,189,248,0.7)' }}
                  >
                    C
                  </span>
                </div>
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 140, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="h-1 rounded-full mt-3"
                  style={{ background: 'linear-gradient(90deg, #FACC15, #EC4899, #38BDF8)' }}
                />
              </motion.div>
            )}

            {/* PHASE 2: Vertical Kinetic Split (MANIKANTA splits UP, FOOD COURT splits DOWN, with center + graphic) */}
            {phase === 2 && (
              <motion.div
                key="phase2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center gap-3"
              >
                {/* Top kinetic word: MANIKANTA */}
                <motion.div
                  initial={{ y: 25, opacity: 0, scaleY: 0.8 }}
                  animate={{ y: 0, opacity: 1, scaleY: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                  className="font-poppins font-black text-3xl sm:text-5xl tracking-widest uppercase text-yellow-400"
                  style={{ textShadow: '0 0 20px rgba(250,204,21,0.8)' }}
                >
                  MANIKANTA
                </motion.div>

                {/* Center kinetic accent: Kinetic Tri-Color Plus & Pill badge */}
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 600, damping: 20, delay: 0.1 }}
                  className="flex items-center gap-2.5 px-3 py-1 rounded-full bg-slate-900/90 border border-pink-500/60 shadow-lg"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-[0_0_8px_#FACC15]" />
                  <span className="text-pink-400 font-poppins font-black text-sm tracking-wider">+</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38BDF8]" />
                </motion.div>

                {/* Bottom kinetic word: FOOD COURT */}
                <motion.div
                  initial={{ y: -25, opacity: 0, scaleY: 0.8 }}
                  animate={{ y: 0, opacity: 1, scaleY: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 22, delay: 0.15 }}
                  className="font-poppins font-black text-3xl sm:text-5xl tracking-widest uppercase text-sky-400"
                  style={{ textShadow: '0 0 20px rgba(56,189,248,0.8)' }}
                >
                  FOOD COURT
                </motion.div>
              </motion.div>
            )}

            {/* PHASE 3: Kinetic Dual Arc / Circular Badge Lockup (Exactly matching video frames 80-110) */}
            {phase === 3 && (
              <motion.div
                key="phase3"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.2, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                className="relative flex flex-col items-center justify-center"
              >
                {/* Center pulsating tri-color ring */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border-4 border-dashed border-pink-500/40 absolute pointer-events-none"
                  style={{ boxShadow: '0 0 35px rgba(236,72,153,0.3)' }}
                />

                {/* Top Arc Typography */}
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-xs sm:text-sm font-poppins font-black tracking-[0.25em] uppercase text-yellow-400 mb-2"
                >
                  ESTD 1996 · THAGARAPUVALASA
                </motion.div>

                {/* Center Bold Emblem */}
                <div className="flex items-center tracking-tight leading-none gap-2 my-1">
                  <span className="font-poppins font-black text-5xl sm:text-7xl text-yellow-400">M</span>
                  <span className="font-poppins font-black text-5xl sm:text-7xl text-pink-500">F</span>
                  <span className="font-poppins font-black text-5xl sm:text-7xl text-sky-400">C</span>
                </div>

                {/* Bottom Arc Typography */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-xs sm:text-sm font-poppins font-black tracking-[0.25em] uppercase text-sky-400 mt-2"
                >
                  PREMIUM DINING &amp; BAKERY
                </motion.div>
              </motion.div>
            )}

            {/* PHASE 4: Final Kinetic Re-Convergence & Supreme Centerpiece Lockup */}
            {phase === 4 && (
              <motion.div
                key="phase4"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                className="flex flex-col items-center"
              >
                <AnimatedLogo variant="full" size={260} animate={true} colorScheme="light" />

                {/* Brand Tagline */}
                <motion.p
                  className="text-xs sm:text-sm font-poppins font-bold text-slate-300 tracking-widest uppercase text-center mt-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.4 }}
                >
                  <span className="text-yellow-400">30+ Years</span>
                  <span className="text-slate-600 mx-2">·</span>
                  <span className="text-pink-400">Thagarapuvalasa</span>
                  <span className="text-slate-600 mx-2">·</span>
                  <span className="text-sky-400">Food Court &amp; Bakery</span>
                </motion.p>
              </motion.div>
            )}
          </div>

          {/* Interactive Skip Button */}
          <motion.button
            type="button"
            onClick={dismiss}
            className="relative z-10 mt-6 text-xs font-poppins font-bold tracking-wider text-slate-300 hover:text-white py-1.5 px-6 rounded-full border border-pink-500/50 hover:border-yellow-400 bg-slate-900/80 transition-all shadow-md active:scale-95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Skip Intro &rarr;
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default BrandIntro
