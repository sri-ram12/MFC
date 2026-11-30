import { motion, useReducedMotion } from 'framer-motion'

interface AnimatedLogoProps {
  size?: number
  className?: string
  animate?: boolean
  variant?: 'full' | 'icon' | 'text'
  colorScheme?: 'dark' | 'light'
}

/**
 * MFC Authentic Triple-Color Identity:
 * M + MANIKANTA  → Vibrant Yellow  #FACC15
 * F + FOOD COURT → Vibrant Pink    #EC4899
 * C              → Sky Blue        #38BDF8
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
      <motion.div
        className={`relative inline-flex flex-col items-center justify-center ${className}`}
        initial={doAnimate ? { scale: 0.8, opacity: 0 } : {}}
        animate={doAnimate ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      >
        <div className="flex items-center tracking-tight leading-none gap-1 select-none">
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.45, color: '#FACC15', textShadow: '0 0 16px rgba(250,204,21,0.7)' }}>M</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.45, color: '#EC4899', textShadow: '0 0 16px rgba(236,72,153,0.7)' }}>F</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.45, color: '#38BDF8', textShadow: '0 0 16px rgba(56,189,248,0.7)' }}>C</span>
        </div>
      </motion.div>
    )
  }

  if (variant === 'text') {
    return (
      <motion.div
        className={`flex flex-col items-center ${className}`}
        initial={doAnimate ? { opacity: 0, y: -6 } : {}}
        animate={doAnimate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center tracking-tight leading-none gap-1">
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.2, color: '#FACC15', textShadow: '0 0 25px rgba(250,204,21,0.7)' }}>M</span>
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.2, color: '#EC4899', textShadow: '0 0 25px rgba(236,72,153,0.7)' }}>F</span>
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.2, color: '#38BDF8', textShadow: '0 0 25px rgba(56,189,248,0.7)' }}>C</span>
        </div>
        <span style={{
          fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: size / 9.5,
          color: isLight ? '#FACC15' : '#0F172A', letterSpacing: '0.16em',
          textTransform: 'uppercase', marginTop: 4,
        }}>
          Manikanta Food Court
        </span>
      </motion.div>
    )
  }

  // ─── FULL Pure Floating Kinetic Motional Logo (NO BOX, CENTRE OF ATTRACTION) ───
  return (
    <motion.div
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
      initial={doAnimate ? { opacity: 0, scale: 0.82 } : {}}
      animate={doAnimate ? { opacity: 1, scale: 1 } : {}}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
    >
      {/* Dynamic Ambient Radiant Halo / Glow Behind Pure Letters */}
      {doAnimate && (
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: size * 1.5,
            height: size * 1.1,
            top: '50%',
            left: '50%',
            translateX: '-50%',
            translateY: '-50%',
            background: 'radial-gradient(ellipse at center, rgba(236,72,153,0.35) 0%, rgba(250,204,21,0.25) 40%, rgba(56,189,248,0.25) 70%, transparent 85%)',
            filter: 'blur(32px)',
          }}
          animate={{
            scale: [0.92, 1.12, 0.92],
            opacity: [0.6, 0.95, 0.6],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Rotating Conic Ring for Centerpiece Energy */}
      {doAnimate && (
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: size * 1.4,
            height: size * 1.4,
            top: '50%',
            left: '50%',
            translateX: '-50%',
            translateY: '-50%',
            background: 'conic-gradient(from 0deg, rgba(250,204,21,0.4) 0%, rgba(236,72,153,0.5) 33%, rgba(56,189,248,0.4) 66%, rgba(250,204,21,0.4) 100%)',
            filter: 'blur(35px)',
            opacity: 0.35,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Top 3 Pulsing Cosmic Dots */}
      <div className="flex items-center gap-3 mb-2 relative z-10">
        {[
          { color: '#FACC15', glow: 'rgba(250,204,21,0.9)', delay: 0 },
          { color: '#EC4899', glow: 'rgba(236,72,153,0.9)', delay: 0.25 },
          { color: '#38BDF8', glow: 'rgba(56,189,248,0.9)', delay: 0.5 },
        ].map(({ color, glow, delay }) => (
          <motion.span
            key={color}
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: color, boxShadow: `0 0 12px ${glow}` }}
            animate={doAnimate ? { scale: [1, 1.6, 1], opacity: [0.7, 1, 0.7] } : {}}
            transition={{ duration: 1.8, repeat: Infinity, delay }}
          />
        ))}
      </div>

      {/* ── HIGH-ENERGY KINETIC M - F - C LETTERS ── */}
      <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 leading-none my-1">
        {/* M Letter (Yellow) */}
        <motion.span
          initial={doAnimate ? { y: -45, opacity: 0, scale: 0.6 } : {}}
          animate={
            doAnimate
              ? {
                  y: [0, -8, 0],
                  scale: [1, 1.04, 1],
                  opacity: 1,
                }
              : {}
          }
          transition={
            doAnimate
              ? {
                  y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                  scale: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                  opacity: { duration: 0.5 },
                }
              : {}
          }
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.52,
            color: '#FACC15',
            textShadow: '0 0 25px rgba(250,204,21,0.85), 0 4px 30px rgba(250,204,21,0.5)',
            display: 'inline-block',
          }}
        >
          M
        </motion.span>

        {/* F Letter (Pink) */}
        <motion.span
          initial={doAnimate ? { y: 45, opacity: 0, scale: 0.6 } : {}}
          animate={
            doAnimate
              ? {
                  y: [0, 8, 0],
                  scale: [1, 1.05, 1],
                  opacity: 1,
                }
              : {}
          }
          transition={
            doAnimate
              ? {
                  y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                  scale: { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                  opacity: { duration: 0.5, delay: 0.15 },
                }
              : {}
          }
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.52,
            color: '#EC4899',
            textShadow: '0 0 25px rgba(236,72,153,0.85), 0 4px 30px rgba(236,72,153,0.5)',
            display: 'inline-block',
          }}
        >
          F
        </motion.span>

        {/* C Letter (Sky Blue) */}
        <motion.span
          initial={doAnimate ? { y: -45, opacity: 0, scale: 0.6 } : {}}
          animate={
            doAnimate
              ? {
                  y: [0, -8, 0],
                  scale: [1, 1.04, 1],
                  opacity: 1,
                }
              : {}
          }
          transition={
            doAnimate
              ? {
                  y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                  scale: { duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                  opacity: { duration: 0.5, delay: 0.3 },
                }
              : {}
          }
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.52,
            color: '#38BDF8',
            textShadow: '0 0 25px rgba(56,189,248,0.85), 0 4px 30px rgba(56,189,248,0.5)',
            display: 'inline-block',
          }}
        >
          C
        </motion.span>
      </div>

      {/* MANIKANTA In Neon Yellow Lettering */}
      <motion.div
        className="relative z-10"
        initial={doAnimate ? { opacity: 0, letterSpacing: '0.45em' } : {}}
        animate={
          doAnimate
            ? {
                opacity: 1,
                letterSpacing: ['0.2em', '0.26em', '0.2em'],
              }
            : {}
        }
        transition={{
          letterSpacing: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          opacity: { duration: 0.6, delay: 0.35 },
        }}
        style={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 800,
          fontSize: size * 0.11,
          color: '#FACC15',
          textTransform: 'uppercase',
          marginTop: 4,
          textShadow: '0 0 16px rgba(250,204,21,0.7)',
        }}
      >
        MANIKANTA
      </motion.div>

      {/* FOOD COURT In Vivid Pink Glowing Banner */}
      <motion.div
        className="relative z-10 mt-2 px-4 py-1 rounded-full shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
          boxShadow: '0 0 20px rgba(236,72,153,0.75), 0 0 40px rgba(236,72,153,0.4)',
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
          scale: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
          scaleX: { duration: 0.5, delay: 0.45, ease: 'backOut' },
          opacity: { duration: 0.5, delay: 0.45 },
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: size * 0.068,
            color: '#FFFFFF',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            display: 'block',
          }}
        >
          FOOD COURT
        </span>
      </motion.div>

      {/* Tri-Color Animated Underline Accent */}
      <div className="relative z-10 flex items-center justify-center gap-2 mt-3">
        <motion.span
          className="h-1 rounded-full bg-yellow-400"
          style={{ width: size * 0.18, boxShadow: '0 0 8px rgba(250,204,21,0.8)' }}
          animate={doAnimate ? { width: [size * 0.18, size * 0.28, size * 0.18] } : {}}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="h-1 rounded-full bg-pink-500"
          style={{ width: size * 0.24, boxShadow: '0 0 8px rgba(236,72,153,0.8)' }}
          animate={doAnimate ? { width: [size * 0.24, size * 0.16, size * 0.24] } : {}}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
        <motion.span
          className="h-1 rounded-full bg-sky-400"
          style={{ width: size * 0.18, boxShadow: '0 0 8px rgba(56,189,248,0.8)' }}
          animate={doAnimate ? { width: [size * 0.18, size * 0.28, size * 0.18] } : {}}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>
    </motion.div>
  )
}

export default AnimatedLogo
