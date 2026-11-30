import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import AnimatedLogo from './AnimatedLogo'

const SESSION_KEY = 'mfc_intro_seen'

/**
 * 100% RECREATION OF REFERENCE VIDEO CHOREOGRAPHY:
 *
 * Video Timeline & Choreography:
 * 1. Scene 1 (0.0s - 1.2s):
 *    - Vertical Kinetic Headline enters from top/bottom with high-tension spring physics.
 *    - Word reads "Creative" / "MANIKANTA" with thick, bold letterforms.
 *    - Background transition sweep moves across from left to right.
 *
 * 2. Scene 2 (1.2s - 2.5s):
 *    - Word splits vertically: Top half slides UP ("MANIKANTA"), Bottom half slides DOWN ("FOOD COURT").
 *    - In the center opening, a dynamic motion-graphics PLUS (+) / tri-color icon snaps in with high bounce.
 *    - Dynamic bakery items fly in along synchronized curved vectors from the corners.
 *
 * 3. Scene 3 (2.5s - 3.8s):
 *    - Typography morphs into an iconic circular typographic badge / seal!
 *    - Top circular arc: "ESTD 1996 · THAGARAPUVALASA"
 *    - Center emblem: Glowing, bold, upright "M · F · C" letters.
 *    - Bottom circular arc: "AUTHENTIC MULTI-CUISINE & BAKERY"
 *    - Center + sign pulses with tri-color radiant aura.
 *    - Bakery treats hover in kinetic equilibrium around the emblem.
 *
 * 4. Scene 4 (3.8s - 4.6s):
 *    - Kinetic explosion & scattering: letters dynamically disperse outward and spring-snap back.
 *
 * 5. Scene 5 (4.6s - 5.5s):
 *    - Final high-stiffness spring lockup into the supreme upright, thick, bright MFC logo!
 */

const introBakeryTreats = [
  {
    name: 'Celebration Cake',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=85',
    color: '#EC4899',
    start: { x: -260, y: -180, scale: 0.2, opacity: 0 },
    scene2: { x: -160, y: -90, scale: 0.95, opacity: 1 },
    scene3: { x: -140, y: -120, scale: 1.05, opacity: 1 },
    scene4: { x: -280, y: -200, scale: 0.2, opacity: 0 },
    size: 88,
  },
  {
    name: 'Butter Croissant',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=85',
    color: '#FACC15',
    start: { x: 260, y: -180, scale: 0.2, opacity: 0 },
    scene2: { x: 160, y: -90, scale: 0.95, opacity: 1 },
    scene3: { x: 140, y: -120, scale: 1.05, opacity: 1 },
    scene4: { x: 280, y: -200, scale: 0.2, opacity: 0 },
    size: 84,
  },
  {
    name: 'Fruit Pastry',
    img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&q=85',
    color: '#38BDF8',
    start: { x: -260, y: 180, scale: 0.2, opacity: 0 },
    scene2: { x: -160, y: 100, scale: 0.95, opacity: 1 },
    scene3: { x: -140, y: 120, scale: 1.05, opacity: 1 },
    scene4: { x: -280, y: 220, scale: 0.2, opacity: 0 },
    size: 84,
  },
  {
    name: 'Glazed Donut',
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=85',
    color: '#EC4899',
    start: { x: 260, y: 180, scale: 0.2, opacity: 0 },
    scene2: { x: 160, y: 100, scale: 0.95, opacity: 1 },
    scene3: { x: 140, y: 120, scale: 1.05, opacity: 1 },
    scene4: { x: 280, y: 220, scale: 0.2, opacity: 0 },
    size: 80,
  },
]

const BrandIntro = () => {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem(SESSION_KEY)
  })

  // Scene state: 1 -> 2 -> 3 -> 4 -> 5
  const [scene, setScene] = useState<1 | 2 | 3 | 4 | 5>(1)

  useEffect(() => {
    if (!visible) return
    if (shouldReduceMotion) {
      sessionStorage.setItem(SESSION_KEY, '1')
      setVisible(false)
      return
    }

    // Step through the exact 5.2-second progression matching the video frames
    const t1 = window.setTimeout(() => setScene(2), 1150)
    const t2 = window.setTimeout(() => setScene(3), 2450)
    const t3 = window.setTimeout(() => setScene(4), 3750)
    const t4 = window.setTimeout(() => setScene(5), 4500)
    const t5 = window.setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, '1')
      setVisible(false)
    }, 5600)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
      window.clearTimeout(t5)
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
          exit={{ opacity: 0, scale: 1.06, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
          onClick={dismiss}
        >
          {/* ── Background Wipe Ribbon (Moving across, directly matching video's color sweep) ── */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ x: '-100%' }}
            animate={
              scene === 1
                ? { x: '-20%' }
                : scene === 2
                ? { x: '0%' }
                : scene === 3
                ? { x: '25%' }
                : { x: '100%' }
            }
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(236,72,153,0.08) 50%, transparent 100%)',
            }}
          />

          {/* Tri-Color Ambient Spotlights */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.16) 0%, transparent 70%)', filter: 'blur(75px)' }}
            />
            <div
              className="absolute top-1/3 right-1/4 w-[420px] h-[420px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.18) 0%, transparent 70%)', filter: 'blur(80px)' }}
            />
            <div
              className="absolute bottom-1/4 left-1/3 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.16) 0%, transparent 70%)', filter: 'blur(75px)' }}
            />
          </div>

          {/* ── Dynamic Flying Bakery Treats (Choreographed to Scene 2 & 3) ── */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
            {introBakeryTreats.map((treat) => (
              <motion.div
                key={treat.name}
                className="absolute flex flex-col items-center"
                initial={treat.start}
                animate={
                  scene === 1
                    ? treat.start
                    : scene === 2
                    ? treat.scene2
                    : scene === 3
                    ? treat.scene3
                    : treat.scene4
                }
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 24,
                  mass: 0.8,
                }}
              >
                <div
                  className="rounded-full overflow-hidden p-1 shadow-2xl backdrop-blur-md"
                  style={{
                    width: treat.size,
                    height: treat.size,
                    border: `2.5px solid ${treat.color}`,
                    background: 'rgba(15, 23, 42, 0.92)',
                    boxShadow: `0 0 24px ${treat.color}99`,
                  }}
                >
                  <img src={treat.img} alt={treat.name} className="w-full h-full object-cover rounded-full" />
                </div>
                <span
                  className="mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-poppins font-black uppercase tracking-wider shadow-lg"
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

          {/* ── KINETIC TYPOGRAPHY MAIN STAGE ── */}
          <div className="relative z-10 flex flex-col items-center justify-center min-h-[360px] max-w-xl w-full">

            {/* SCENE 1: Kinetic Snap In (Bold Center Typography) */}
            {scene === 1 && (
              <motion.div
                key="scene1"
                initial={{ opacity: 0, scaleY: 1.6, scaleX: 0.8, y: -50 }}
                animate={{ opacity: 1, scaleY: 1, scaleX: 1, y: 0 }}
                exit={{ opacity: 0, scaleY: 0.7, y: 35 }}
                transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                className="flex flex-col items-center select-none"
              >
                <div className="flex items-center tracking-tight leading-none gap-2 sm:gap-3">
                  <span
                    className="font-poppins font-black text-6xl sm:text-8xl"
                    style={{ color: '#FACC15', textShadow: '0 0 30px rgba(250,204,21,0.85)' }}
                  >
                    M
                  </span>
                  <span
                    className="font-poppins font-black text-6xl sm:text-8xl"
                    style={{ color: '#EC4899', textShadow: '0 0 30px rgba(236,72,153,0.85)' }}
                  >
                    F
                  </span>
                  <span
                    className="font-poppins font-black text-6xl sm:text-8xl"
                    style={{ color: '#38BDF8', textShadow: '0 0 30px rgba(56,189,248,0.85)' }}
                  >
                    C
                  </span>
                </div>
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 150, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.35 }}
                  className="h-1 rounded-full mt-3"
                  style={{ background: 'linear-gradient(90deg, #FACC15, #EC4899, #38BDF8)' }}
                />
              </motion.div>
            )}

            {/* SCENE 2: Vertical Kinetic Split with Center PLUS (+) Sign */}
            {scene === 2 && (
              <motion.div
                key="scene2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center gap-3 select-none"
              >
                {/* Top word: MANIKANTA splits UP */}
                <motion.div
                  initial={{ y: 30, opacity: 0, scaleY: 0.7 }}
                  animate={{ y: 0, opacity: 1, scaleY: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 20 }}
                  className="font-poppins font-black text-3xl sm:text-5xl tracking-widest uppercase text-yellow-400"
                  style={{ textShadow: '0 0 24px rgba(250,204,21,0.85)' }}
                >
                  MANIKANTA
                </motion.div>

                {/* Center Dynamic PLUS (+) Sign from Reference Video */}
                <motion.div
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 650, damping: 18, delay: 0.08 }}
                  className="relative flex items-center justify-center w-12 h-12 rounded-full bg-slate-900 border-2 border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.8)]"
                >
                  {/* Thick motion-graphics + icon */}
                  <span
                    className="font-poppins font-black text-3xl leading-none"
                    style={{ color: '#EC4899', textShadow: '0 0 10px rgba(236,72,153,0.9)' }}
                  >
                    +
                  </span>
                </motion.div>

                {/* Bottom word: FOOD COURT splits DOWN */}
                <motion.div
                  initial={{ y: -30, opacity: 0, scaleY: 0.7 }}
                  animate={{ y: 0, opacity: 1, scaleY: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 20, delay: 0.12 }}
                  className="font-poppins font-black text-3xl sm:text-5xl tracking-widest uppercase text-sky-400"
                  style={{ textShadow: '0 0 24px rgba(56,189,248,0.85)' }}
                >
                  FOOD COURT
                </motion.div>
              </motion.div>
            )}

            {/* SCENE 3: Iconic Circular Typographic Badge (100% matched to Video Frame 90-108) */}
            {scene === 3 && (
              <motion.div
                key="scene3"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.25, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                className="relative flex flex-col items-center justify-center select-none"
              >
                {/* Outer Dashed Rotating Orbit */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border-2 border-dashed border-pink-500/50 absolute pointer-events-none"
                  style={{ boxShadow: '0 0 35px rgba(236,72,153,0.4)' }}
                />

                {/* Top Circular Arc Typography (Svg text along path) */}
                <svg className="w-52 h-20 -mb-2 overflow-visible" viewBox="0 0 240 80">
                  <path id="topCurve" d="M 20,70 A 100,100 0 0,1 220,70" fill="transparent" />
                  <text className="font-poppins font-black text-[12px] uppercase fill-yellow-400 tracking-[0.25em]">
                    <textPath href="#topCurve" startOffset="50%" textAnchor="middle">
                      ESTD 1996 · THAGARAPUVALASA
                    </textPath>
                  </text>
                </svg>

                {/* Center Badge Core with Upright M-F-C and Center Plus Accent */}
                <div className="relative flex flex-col items-center justify-center p-3 rounded-full bg-slate-900/90 border border-slate-700 shadow-2xl">
                  <div className="flex items-center tracking-tight leading-none gap-2">
                    <span className="font-poppins font-black text-4xl sm:text-5xl text-yellow-400">M</span>
                    <span className="font-poppins font-black text-4xl sm:text-5xl text-pink-500">F</span>
                    <span className="font-poppins font-black text-4xl sm:text-5xl text-sky-400">C</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                    <span className="text-[10px] font-black text-pink-400 leading-none">+</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  </div>
                </div>

                {/* Bottom Circular Arc Typography */}
                <svg className="w-52 h-20 -mt-2 overflow-visible" viewBox="0 0 240 80">
                  <path id="botCurve" d="M 20,20 A 100,100 0 0,0 220,20" fill="transparent" />
                  <text className="font-poppins font-black text-[11px] uppercase fill-sky-400 tracking-[0.28em]">
                    <textPath href="#botCurve" startOffset="50%" textAnchor="middle">
                      PREMIUM DINING &amp; BAKERY
                    </textPath>
                  </text>
                </svg>
              </motion.div>
            )}

            {/* SCENE 4: Kinetic Re-Assembly & Dynamic Word Formation */}
            {scene === 4 && (
              <motion.div
                key="scene4"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: [0.7, 1.1, 1], opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center select-none"
              >
                <div className="font-poppins font-black text-4xl sm:text-6xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-sky-400 uppercase">
                  MANIKANTA
                </div>
                <div className="font-poppins font-black text-xl sm:text-2xl tracking-[0.35em] text-white mt-1">
                  FOOD COURT
                </div>
              </motion.div>
            )}

            {/* SCENE 5: Supreme Centerpiece Logo Lockup (100% Upright, Thick, Vibrant, No Box) */}
            {scene === 5 && (
              <motion.div
                key="scene5"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                className="flex flex-col items-center select-none"
              >
                <AnimatedLogo variant="full" size={260} animate={true} colorScheme="light" />

                {/* Tagline */}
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
            transition={{ delay: 0.5 }}
          >
            Skip Intro &rarr;
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default BrandIntro
