import { motion, useReducedMotion } from 'framer-motion'

interface AnimatedLogoProps {
  size?: number
  className?: string
  animate?: boolean
  variant?: 'full' | 'icon' | 'text'
  colorScheme?: 'dark' | 'light'
}

/**
 * MFC Kinetic Motional Typography:
 * - NO ROTATION / NO TILT / 100% Straight Upright Typography
 * - Bold, extra-thick letterforms (900 weight)
 * - Bright, punchy brand tri-colors:
 *   🟡 M : Radiant Sunburst Yellow (#FACC15)
 *   🩷 F : Punchy Ultra Pink (#EC4899)
 *   🔵 C : Vibrant Electric Sky Blue (#38BDF8)
 * - Kinetic vertical stretch-and-snap entry
 */
const AnimatedLogo = ({
  size = 180,
  className = '',
  animate = true,
  variant = 'full',
  colorScheme = 'dark',
}: AnimatedLogoProps) => {
  const isLight = colorScheme === 'light'
  const shouldReduceMotion = useReducedMotion()
  const doAnimate = animate && !shouldReduceMotion

  if (variant === 'icon') {
    return (
      <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
        <div className="flex items-center tracking-tight leading-none gap-0.5">
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.46, color: '#FACC15', textShadow: '0 0 16px rgba(250,204,21,0.6)' }}>M</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.46, color: '#EC4899', textShadow: '0 0 16px rgba(236,72,153,0.6)' }}>F</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.46, color: '#38BDF8', textShadow: '0 0 16px rgba(56,189,248,0.6)' }}>C</span>
        </div>
      </div>
    )
  }

  if (variant === 'text') {
    return (
      <motion.div
        className={`flex flex-col items-center select-none ${className}`}
        initial={doAnimate ? { opacity: 0, scale: 0.9 } : {}}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      >
        <div className="flex items-center tracking-tight leading-none gap-1">
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size / 2.2, color: '#FACC15', textShadow: '0 0 18px rgba(250,204,21,0.6)' }}>M</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size / 2.2, color: '#EC4899', textShadow: '0 0 18px rgba(236,72,153,0.6)' }}>F</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size / 2.2, color: '#38BDF8', textShadow: '0 0 18px rgba(56,189,248,0.6)' }}>C</span>
        </div>
        <span style={{
          fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: size / 9,
          color: isLight ? '#FACC15' : '#0F172A', letterSpacing: '0.16em',
          textTransform: 'uppercase', marginTop: 3,
        }}>
          Manikanta Food Court
        </span>
      </motion.div>
    )
  }

  // ─── FULL KINETIC TYPOGRAPHY CENTERPIECE (STRICTLY NO TILT / NO ROTATION) ───
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>

      {/* Atmospheric Radial Halo (NO ROTATION) */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: size * 1.5,
          height: size * 1.0,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(ellipse at center, rgba(236,72,153,0.32) 0%, rgba(250,204,21,0.22) 40%, rgba(56,189,248,0.2) 70%, transparent 85%)',
          filter: 'blur(36px)',
        }}
      />

      {/* 3 Bright Indicator Bullets */}
      <div className="flex items-center gap-2.5 mb-2 relative z-10">
        {[
          { color: '#FACC15', glow: 'rgba(250,204,21,0.9)' },
          { color: '#EC4899', glow: 'rgba(236,72,153,0.9)' },
          { color: '#38BDF8', glow: 'rgba(56,189,248,0.9)' },
        ].map(({ color, glow }, i) => (
          <motion.span
            key={color}
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: color, boxShadow: `0 0 10px ${glow}` }}
            initial={doAnimate ? { scale: 0, opacity: 0 } : {}}
            animate={doAnimate ? { scale: [1, 1.35, 1], opacity: 1 } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>

      {/* ── BOLD, THICK, BRIGHT M - F - C KINETIC GRAPHIC LETTERS (NO TILT / 100% LEVEL) ── */}
      <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 leading-none my-1">

        {/* M Letter (Bright Sunburst Yellow, Ultra-Thick) */}
        <motion.span
          custom={0}
          initial={doAnimate ? 'initial' : false}
          animate={doAnimate ? ['animate', 'loop'] : false}
          variants={{
            initial: { y: -70, opacity: 0, scaleY: 1.4, filter: 'blur(8px)' },
            animate: {
              y: 0,
              opacity: 1,
              scaleY: 1,
              filter: 'blur(0px)',
              transition: { type: 'spring', stiffness: 420, damping: 22, delay: 0.05 },
            },
            loop: {
              y: [0, -8, 0],
              transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
            },
          }}
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.55,
            color: '#FACC15',
            textShadow: '0 0 24px rgba(250,204,21,0.8), 0 4px 18px rgba(250,204,21,0.4)',
            letterSpacing: '-0.02em',
            display: 'inline-block',
            transform: 'none', // Strictly no tilt
          }}
        >
          M
        </motion.span>

        {/* F Letter (Punchy Ultra Pink, Ultra-Thick) */}
        <motion.span
          custom={1}
          initial={doAnimate ? 'initial' : false}
          animate={doAnimate ? ['animate', 'loop'] : false}
          variants={{
            initial: { y: 70, opacity: 0, scaleY: 1.4, filter: 'blur(8px)' },
            animate: {
              y: 0,
              opacity: 1,
              scaleY: 1,
              filter: 'blur(0px)',
              transition: { type: 'spring', stiffness: 420, damping: 22, delay: 0.18 },
            },
            loop: {
              y: [0, 8, 0],
              transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
            },
          }}
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.55,
            color: '#EC4899',
            textShadow: '0 0 24px rgba(236,72,153,0.8), 0 4px 18px rgba(236,72,153,0.4)',
            letterSpacing: '-0.02em',
            display: 'inline-block',
            transform: 'none', // Strictly no tilt
          }}
        >
          F
        </motion.span>

        {/* C Letter (Vibrant Electric Sky Blue, Ultra-Thick) */}
        <motion.span
          custom={2}
          initial={doAnimate ? 'initial' : false}
          animate={doAnimate ? ['animate', 'loop'] : false}
          variants={{
            initial: { y: -70, opacity: 0, scaleY: 1.4, filter: 'blur(8px)' },
            animate: {
              y: 0,
              opacity: 1,
              scaleY: 1,
              filter: 'blur(0px)',
              transition: { type: 'spring', stiffness: 420, damping: 22, delay: 0.3 },
            },
            loop: {
              y: [0, -8, 0],
              transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
            },
          }}
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.55,
            color: '#38BDF8',
            textShadow: '0 0 24px rgba(56,189,248,0.8), 0 4px 18px rgba(56,189,248,0.4)',
            letterSpacing: '-0.02em',
            display: 'inline-block',
            transform: 'none', // Strictly no tilt
          }}
        >
          C
        </motion.span>
      </div>

      {/* MANIKANTA In Punchy Vivid Yellow — Kinetic Letter-Spacing Expansion */}
      <motion.div
        className="relative z-10"
        initial={doAnimate ? { opacity: 0, letterSpacing: '0.05em', scale: 0.85 } : {}}
        animate={
          doAnimate
            ? {
                opacity: 1,
                letterSpacing: ['0.22em', '0.28em', '0.22em'],
                scale: 1,
              }
            : {}
        }
        transition={{
          opacity: { duration: 0.4, delay: 0.4 },
          scale: { type: 'spring', stiffness: 350, damping: 20, delay: 0.4 },
          letterSpacing: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
        }}
        style={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 900,
          fontSize: size * 0.12,
          color: '#FACC15',
          textShadow: '0 0 16px rgba(250,204,21,0.65)',
          textTransform: 'uppercase',
          marginTop: 4,
          transform: 'none', // Strictly no tilt
        }}
      >
        MANIKANTA
      </motion.div>

      {/* FOOD COURT In Glowing Pink Banner Pill */}
      <motion.div
        className="relative z-10 mt-2 px-5 py-1 rounded-full shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
          boxShadow: '0 0 20px rgba(236,72,153,0.7), 0 0 35px rgba(236,72,153,0.3)',
          transform: 'none', // Strictly no tilt
        }}
        initial={doAnimate ? { scaleX: 0, opacity: 0 } : {}}
        animate={
          doAnimate
            ? {
                scaleX: 1,
                opacity: 1,
                scale: [1, 1.05, 1],
              }
            : {}
        }
        transition={{
          scaleX: { duration: 0.45, delay: 0.5, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.45, delay: 0.5 },
          scale: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.07,
            color: '#FFFFFF',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            display: 'block',
          }}
        >
          FOOD COURT
        </span>
      </motion.div>

      {/* Animated Tri-Color Underline Track */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 mt-3">
        <motion.span
          className="h-1 rounded-full bg-yellow-400"
          style={{ width: size * 0.2, boxShadow: '0 0 8px rgba(250,204,21,0.8)' }}
          animate={doAnimate ? { width: [size * 0.2, size * 0.3, size * 0.2] } : {}}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="h-1 rounded-full bg-pink-500"
          style={{ width: size * 0.26, boxShadow: '0 0 8px rgba(236,72,153,0.8)' }}
          animate={doAnimate ? { width: [size * 0.26, size * 0.16, size * 0.26] } : {}}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        />
        <motion.span
          className="h-1 rounded-full bg-sky-400"
          style={{ width: size * 0.2, boxShadow: '0 0 8px rgba(56,189,248,0.8)' }}
          animate={doAnimate ? { width: [size * 0.2, size * 0.3, size * 0.2] } : {}}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        />
      </div>
    </div>
  )
}

export default AnimatedLogo
