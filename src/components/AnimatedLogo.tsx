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
 * M + MANIKANTA  → Warm Balanced Yellow  #EAB308
 * F + FOOD COURT → Warm Balanced Pink    #DB2777
 * C              → Calm Sky Blue         #0284C7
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
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.44, color: '#EAB308' }}>M</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.44, color: '#DB2777' }}>F</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.44, color: '#0284C7' }}>C</span>
        </div>
      </div>
    )
  }

  if (variant === 'text') {
    return (
      <motion.div
        className={`flex flex-col items-center select-none ${className}`}
        initial={doAnimate ? { opacity: 0, y: -4 } : {}}
        animate={doAnimate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center tracking-tight leading-none gap-1">
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.3, color: '#EAB308' }}>M</span>
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.3, color: '#DB2777' }}>F</span>
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.3, color: '#0284C7' }}>C</span>
        </div>
        <span style={{
          fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: size / 10,
          color: isLight ? '#EAB308' : '#0F172A', letterSpacing: '0.14em',
          textTransform: 'uppercase', marginTop: 3,
        }}>
          Manikanta Food Court
        </span>
      </motion.div>
    )
  }

  // ─── FULL Natural Floating Logo (Controlled Soft Brightness, Gentle Wave Effect, NO SPINNING) ───
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>

      {/* Gentle Soft Ambient Glow (No aggressive neon, no rotation) */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: size * 1.3,
          height: size * 0.9,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(ellipse at center, rgba(219,39,119,0.18) 0%, rgba(234,179,8,0.12) 45%, rgba(2,132,199,0.12) 75%, transparent 85%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Top 3 Balanced Accent Dots */}
      <div className="flex items-center gap-2 mb-2 relative z-10">
        {[
          { color: '#EAB308', delay: 0 },
          { color: '#DB2777', delay: 0.2 },
          { color: '#0284C7', delay: 0.4 },
        ].map(({ color, delay }) => (
          <motion.span
            key={color}
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: color, opacity: 0.85 }}
            animate={doAnimate ? { scale: [1, 1.25, 1], opacity: [0.75, 1, 0.75] } : {}}
            transition={{ duration: 2.2, repeat: Infinity, delay, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* ── SMOOTH WAVE-FLOATING M - F - C LETTERS ── */}
      <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-2.5 leading-none my-1">
        {/* M Letter (Warm Gold/Yellow) */}
        <motion.span
          animate={
            doAnimate
              ? {
                  y: [0, -6, 0],
                }
              : {}
          }
          transition={
            doAnimate
              ? {
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : {}
          }
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.5,
            color: '#EAB308',
            textShadow: '0 2px 14px rgba(234,179,8,0.3)',
            display: 'inline-block',
          }}
        >
          M
        </motion.span>

        {/* F Letter (Warm Rose/Pink) */}
        <motion.span
          animate={
            doAnimate
              ? {
                  y: [0, -6, 0],
                }
              : {}
          }
          transition={
            doAnimate
              ? {
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.25,
                }
              : {}
          }
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.5,
            color: '#DB2777',
            textShadow: '0 2px 14px rgba(219,39,119,0.3)',
            display: 'inline-block',
          }}
        >
          F
        </motion.span>

        {/* C Letter (Calm Sky Blue) */}
        <motion.span
          animate={
            doAnimate
              ? {
                  y: [0, -6, 0],
                }
              : {}
          }
          transition={
            doAnimate
              ? {
                  duration: 2.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }
              : {}
          }
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.5,
            color: '#0284C7',
            textShadow: '0 2px 14px rgba(2,132,199,0.3)',
            display: 'inline-block',
          }}
        >
          C
        </motion.span>
      </div>

      {/* MANIKANTA In Balanced Warm Yellow */}
      <motion.div
        className="relative z-10"
        initial={doAnimate ? { opacity: 0 } : {}}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 800,
          fontSize: size * 0.1,
          color: '#EAB308',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          marginTop: 3,
        }}
      >
        MANIKANTA
      </motion.div>

      {/* FOOD COURT In Soft Pink Banner */}
      <motion.div
        className="relative z-10 mt-2 px-3.5 py-0.5 rounded-full"
        style={{
          backgroundColor: '#DB2777',
          boxShadow: '0 2px 10px rgba(219,39,119,0.35)',
        }}
        initial={doAnimate ? { scale: 0.9, opacity: 0 } : {}}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 700,
            fontSize: size * 0.062,
            color: '#FFFFFF',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            display: 'block',
          }}
        >
          FOOD COURT
        </span>
      </motion.div>

      {/* Soft Tri-Color Underline */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 mt-3 opacity-75">
        <span className="h-0.5 w-6 rounded-full bg-yellow-500" />
        <span className="h-0.5 w-8 rounded-full bg-pink-600" />
        <span className="h-0.5 w-6 rounded-full bg-sky-600" />
      </div>
    </div>
  )
}

export default AnimatedLogo
