import { FC } from 'react'

interface AnimatedLogoProps {
  size?: number
  className?: string
  animate?: boolean
  variant?: 'full' | 'icon' | 'text'
  colorScheme?: 'dark' | 'light'
}

/**
 * MFC Static & Clean Brand Logo:
 * - 100% STATIC, 100% UPRIGHT, STRICTLY NO TILTING, NO ROTATING
 * - Bold, extra-thick letterforms (900 weight)
 * - Bright, punchy brand tri-colors:
 *   🟡 M : Radiant Sunburst Yellow (#FACC15)
 *   🩷 F : Punchy Ultra Pink (#EC4899)
 *   🔵 C : Vibrant Electric Sky Blue (#38BDF8)
 * - Boxless, level, and clean
 */
const AnimatedLogo: FC<AnimatedLogoProps> = ({
  size = 180,
  className = '',
  variant = 'full',
  colorScheme = 'light',
}) => {
  const isLight = colorScheme === 'light'

  if (variant === 'icon') {
    return (
      <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
        <div className="flex items-center tracking-tight leading-none gap-0.5">
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.46, color: '#FACC15', textShadow: '0 0 16px rgba(250,204,21,0.6)' }}>M</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.46, color: '#EC4899', textShadow: '0 0 16px rgba(236,72,153,0.6)' }}>F</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size * 0.49, color: '#38BDF8', textShadow: '0 0 16px rgba(56,189,248,0.6)' }}>C</span>
        </div>
      </div>
    )
  }

  if (variant === 'text') {
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <div className="flex items-center tracking-tight leading-none gap-1">
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size / 2.2, color: '#FACC15', textShadow: '0 0 18px rgba(250,204,21,0.6)' }}>M</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size / 2.2, color: '#EC4899', textShadow: '0 0 18px rgba(236,72,153,0.6)' }}>F</span>
          <span style={{ fontFamily: 'Poppins, Arial Black, sans-serif', fontWeight: 900, fontSize: size / 2.08, color: '#38BDF8', textShadow: '0 0 18px rgba(56,189,248,0.6)' }}>C</span>
        </div>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: size / 9,
            color: isLight ? '#0F172A' : '#FFFFFF',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginTop: 3,
          }}
        >
          Manikanta Food Court
        </span>
      </div>
    )
  }

  // ─── FULL STATIC BRAND CENTERPIECE (STRICTLY LEVEL & ZERO TILT) ───
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>

      {/* 3 Bright Indicator Bullets */}
      <div className="flex items-center gap-2 mb-2 relative z-10">
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: '#FACC15', boxShadow: '0 0 10px rgba(250,204,21,0.9)' }}
        />
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: '#EC4899', boxShadow: '0 0 10px rgba(236,72,153,0.9)' }}
        />
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 10px rgba(56,189,248,0.9)' }}
        />
      </div>

      {/* ── BOLD, THICK, BRIGHT M - F - C GRAPHIC LETTERS (100% STATIC, 0 DEGREE TILT) ── */}
      <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 leading-none my-1">
        {/* M Letter (Radiant Sunburst Yellow, Ultra-Thick 900) */}
        <span
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.55,
            color: '#FACC15',
            textShadow: '0 0 24px rgba(250,204,21,0.8), 0 4px 18px rgba(250,204,21,0.4)',
            letterSpacing: '-0.02em',
            display: 'inline-block',
            transform: 'none',
          }}
        >
          M
        </span>

        {/* F Letter (Punchy Ultra Pink, Ultra-Thick 900) */}
        <span
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.55,
            color: '#EC4899',
            textShadow: '0 0 24px rgba(236,72,153,0.8), 0 4px 18px rgba(236,72,153,0.4)',
            letterSpacing: '-0.02em',
            display: 'inline-block',
            transform: 'none',
          }}
        >
          F
        </span>

        {/* C Letter (Vibrant Electric Sky Blue, Ultra-Thick 900, optically matched to M & F) */}
        <span
          style={{
            fontFamily: 'Poppins, Arial Black, sans-serif',
            fontWeight: 900,
            fontSize: size * 0.59,
            color: '#38BDF8',
            textShadow: '0 0 24px rgba(56,189,248,0.85), 0 4px 18px rgba(56,189,248,0.45)',
            letterSpacing: '-0.02em',
            display: 'inline-block',
            transform: 'none',
          }}
        >
          C
        </span>
      </div>

      {/* MANIKANTA In Punchy Brand Yellow — Static & Clean */}
      <div
        className="relative z-10"
        style={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 900,
          fontSize: size * 0.12,
          color: '#EAB308',
          textShadow: '0 2px 10px rgba(234,179,8,0.5)',
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          marginTop: 4,
          transform: 'none',
        }}
      >
        MANIKANTA
      </div>

      {/* FOOD COURT In Glowing Pink Banner Pill */}
      <div
        className="relative z-10 mt-2 px-5 py-1 rounded-full shadow-md"
        style={{
          background: 'linear-gradient(135deg, #EC4899 0%, #DB2777 100%)',
          boxShadow: '0 0 16px rgba(236,72,153,0.6)',
          transform: 'none',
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
      </div>

      {/* Tri-Color Underline Accent Track */}
      <div className="relative z-10 flex items-center justify-center gap-1.5 mt-3">
        <span
          className="h-1 rounded-full bg-yellow-400"
          style={{ width: size * 0.2, boxShadow: '0 0 8px rgba(250,204,21,0.8)' }}
        />
        <span
          className="h-1 rounded-full bg-pink-500"
          style={{ width: size * 0.26, boxShadow: '0 0 8px rgba(236,72,153,0.8)' }}
        />
        <span
          className="h-1 rounded-full bg-sky-400"
          style={{ width: size * 0.2, boxShadow: '0 0 8px rgba(56,189,248,0.8)' }}
        />
      </div>
    </div>
  )
}

export default AnimatedLogo
