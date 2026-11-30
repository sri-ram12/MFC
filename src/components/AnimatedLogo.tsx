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
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 120 100"
        width={size}
        height={size * 0.83}
        className={className}
        initial={doAnimate ? { scale: 0.75, opacity: 0 } : {}}
        animate={doAnimate ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      >
        <defs>
          <linearGradient id="slatBg-ic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id="triBorder-ic" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="50%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <pattern id="verticalSlats-ic" width="6" height="10" patternUnits="userSpaceOnUse">
            <rect width="3" height="10" fill="#0B1120" opacity="0.6" />
          </pattern>
          <filter id="glow-y-ic">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-p-ic">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-b-ic">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Tri-color outer glow ring */}
        <ellipse cx="60" cy="50" rx="58" ry="48" fill="none" stroke="url(#triBorder-ic)" strokeWidth="1.5" opacity="0.4" />

        {/* Architectural Signage Frame */}
        <rect x="4" y="4" width="112" height="92" rx="16" fill="url(#slatBg-ic)" stroke="url(#triBorder-ic)" strokeWidth="3" />
        <rect x="10" y="10" width="100" height="80" rx="11" fill="url(#verticalSlats-ic)" />

        {/* M (Yellow) */}
        <text x="30" y="62" fontFamily="Poppins, Arial Black, sans-serif" fontWeight="900" fontSize="40"
          fill="#FACC15" textAnchor="middle" filter="url(#glow-y-ic)"
          style={{ textShadow: '0 0 12px #FACC15' }}>M</text>

        {/* F (Pink) */}
        <text x="60" y="62" fontFamily="Poppins, Arial Black, sans-serif" fontWeight="900" fontSize="40"
          fill="#EC4899" textAnchor="middle" filter="url(#glow-p-ic)">F</text>

        {/* C (Sky Blue) */}
        <text x="90" y="62" fontFamily="Poppins, Arial Black, sans-serif" fontWeight="900" fontSize="40"
          fill="#38BDF8" textAnchor="middle" filter="url(#glow-b-ic)">C</text>

        {/* MANIKANTA in Yellow */}
        <text x="60" y="78" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="9"
          fill="#FACC15" letterSpacing="1.8" textAnchor="middle">MANIKANTA</text>

        {/* FOOD COURT pill in Pink + White */}
        <rect x="22" y="81" width="76" height="11" rx="4" fill="#EC4899" />
        <text x="60" y="89.5" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="6.5"
          fill="#FFFFFF" letterSpacing="1.6" textAnchor="middle">FOOD COURT</text>
      </motion.svg>
    )
  }

  if (variant === 'text') {
    return (
      <motion.div
        className={`flex flex-col ${className}`}
        initial={doAnimate ? { opacity: 0, y: -6 } : {}}
        animate={doAnimate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center tracking-tight leading-none gap-0.5">
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.6, color: '#FACC15', textShadow: '0 0 20px rgba(250,204,21,0.6)' }}>M</span>
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.6, color: '#EC4899', textShadow: '0 0 20px rgba(236,72,153,0.6)' }}>F</span>
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: size / 2.6, color: '#38BDF8', textShadow: '0 0 20px rgba(56,189,248,0.6)' }}>C</span>
        </div>
        <span style={{
          fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: size / 10,
          color: isLight ? '#FACC15' : '#0F172A', letterSpacing: '0.16em',
          textTransform: 'uppercase', marginTop: 3,
        }}>
          Manikanta Food Court
        </span>
      </motion.div>
    )
  }

  // ─── FULL Architectural Signage with Premium Tri-Color Kinetic FX ───
  const frameWidth = size * 1.15
  const frameHeight = size * 0.85

  return (
    <motion.div
      className={`relative flex flex-col items-center ${className}`}
      initial={doAnimate ? { opacity: 0, y: 16 } : {}}
      animate={doAnimate ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Rotating tri-color glow ring behind the box */}
      {doAnimate && (
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: frameWidth * 1.18,
            height: frameHeight * 1.18,
            top: '50%',
            left: '50%',
            translateX: '-50%',
            translateY: '-50%',
            background: 'conic-gradient(from 0deg, #FACC15 0%, #EC4899 33%, #38BDF8 66%, #FACC15 100%)',
            filter: 'blur(22px)',
            opacity: 0.35,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {/* Triple-color ambient spotlight blobs */}
      <motion.div
        className="absolute -inset-6 rounded-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(250,204,21,0.45) 0%, transparent 60%), radial-gradient(ellipse at 50% 50%, rgba(236,72,153,0.45) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(56,189,248,0.45) 0%, transparent 60%)',
          filter: 'blur(28px)',
        }}
        animate={doAnimate ? { opacity: [0.5, 0.9, 0.5], scale: [0.95, 1.05, 0.95] } : {}}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Architectural Signage Box */}
      <motion.div
        className="relative z-10 rounded-2xl shadow-2xl overflow-hidden"
        style={{
          width: frameWidth,
          height: frameHeight,
          padding: '3px',
          background: 'linear-gradient(135deg, #FACC15 0%, #EC4899 50%, #38BDF8 100%)',
          boxShadow: '0 0 40px rgba(236,72,153,0.5), 0 0 60px rgba(56,189,248,0.3), 0 0 80px rgba(250,204,21,0.3)',
        }}
        initial={doAnimate ? { scale: 0.85, opacity: 0 } : {}}
        animate={doAnimate ? { scale: 1, opacity: 1 } : {}}
        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      >
        <div
          className="relative w-full h-full rounded-[13px] flex flex-col items-center justify-center overflow-hidden px-4 py-3"
          style={{
            backgroundColor: '#0F172A',
            backgroundImage: 'repeating-linear-gradient(90deg, rgba(2,6,23,0.75) 0px, rgba(2,6,23,0.75) 4px, rgba(30,41,59,0.5) 4px, rgba(30,41,59,0.5) 8px)',
          }}
        >
          {/* Animated Light Sweep */}
          {doAnimate && (
            <motion.div
              className="absolute inset-0 pointer-events-none z-20"
              style={{ background: 'linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.18) 50%, transparent 75%)' }}
              initial={{ x: '-120%' }}
              animate={{ x: '140%' }}
              transition={{ duration: 2.0, repeat: Infinity, repeatDelay: 3.8, ease: 'easeInOut' }}
            />
          )}

          {/* Top pulsing tri-color accent dots */}
          <div className="flex items-center gap-2 mb-2">
            {[
              { color: '#FACC15', shadow: 'rgba(250,204,21,0.9)', delay: 0 },
              { color: '#EC4899', shadow: 'rgba(236,72,153,0.9)', delay: 0.3 },
              { color: '#38BDF8', shadow: 'rgba(56,189,248,0.9)', delay: 0.6 },
            ].map(({ color, shadow, delay }) => (
              <motion.span
                key={color}
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: color, boxShadow: `0 0 8px ${shadow}` }}
                animate={doAnimate ? { scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] } : {}}
                transition={{ duration: 1.6, repeat: Infinity, delay }}
              />
            ))}
          </div>

          {/* Staggered M F C with NEON glow + bounce */}
          <div className="flex items-baseline justify-center gap-2 leading-none select-none">
            {[
              { letter: 'M', color: '#FACC15', glow: 'rgba(250,204,21,0.8)', delay: 0.08 },
              { letter: 'F', color: '#EC4899', glow: 'rgba(236,72,153,0.8)', delay: 0.2 },
              { letter: 'C', color: '#38BDF8', glow: 'rgba(56,189,248,0.8)', delay: 0.32 },
            ].map(({ letter, color, glow, delay }) => (
              <motion.span
                key={letter}
                initial={doAnimate ? { y: -32, opacity: 0, scale: 0.5 } : {}}
                animate={doAnimate ? { y: 0, opacity: 1, scale: 1 } : {}}
                transition={{ type: 'spring', stiffness: 320, damping: 16, delay }}
                style={{
                  fontFamily: 'Poppins, Arial Black, sans-serif',
                  fontWeight: 900,
                  fontSize: size * 0.36,
                  color,
                  textShadow: `0 0 20px ${glow}, 0 4px 24px ${glow}`,
                  display: 'inline-block',
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* MANIKANTA — yellow letter-spacing reveal */}
          <motion.div
            initial={doAnimate ? { opacity: 0, letterSpacing: '0.4em' } : {}}
            animate={doAnimate ? { opacity: 1, letterSpacing: '0.18em' } : {}}
            transition={{ duration: 0.55, delay: 0.38 }}
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 800,
              fontSize: size * 0.09,
              color: '#FACC15',
              textTransform: 'uppercase',
              marginTop: 3,
              textShadow: '0 0 10px rgba(250,204,21,0.6)',
            }}
          >
            MANIKANTA
          </motion.div>

          {/* FOOD COURT on Pink Banner — scaleX reveal */}
          <motion.div
            initial={doAnimate ? { scaleX: 0, opacity: 0 } : {}}
            animate={doAnimate ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.42, delay: 0.48, ease: 'backOut' }}
            className="mt-1.5 px-3 py-0.5 rounded-md"
            style={{ backgroundColor: '#EC4899', boxShadow: '0 0 14px rgba(236,72,153,0.7)' }}
          >
            <span style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 800,
              fontSize: size * 0.057,
              color: '#FFFFFF',
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              display: 'block',
            }}>
              FOOD COURT
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Sub-label below signage */}
      <motion.div
        className="text-center mt-3"
        initial={doAnimate ? { opacity: 0, y: 8 } : {}}
        animate={doAnimate ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.55 }}
      >
        <div className="flex items-center justify-center gap-1.5 mb-1">
          {[
            { color: '#FACC15', shadow: '0 0 8px rgba(250,204,21,0.8)' },
            { color: '#EC4899', shadow: '0 0 8px rgba(236,72,153,0.8)' },
            { color: '#38BDF8', shadow: '0 0 8px rgba(56,189,248,0.8)' },
          ].map(({ color, shadow }) => (
            <span key={color} className="w-6 h-1 rounded-full" style={{ backgroundColor: color, boxShadow: shadow }} />
          ))}
        </div>
        <div style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 600,
          fontSize: Math.max(10, size * 0.048),
          color: isLight ? '#E2E8F0' : '#475569',
          letterSpacing: '0.12em',
          marginTop: 4,
        }}>
          Thagarapuvalasa · Est. 1996
        </div>
      </motion.div>
    </motion.div>
  )
}

export default AnimatedLogo
