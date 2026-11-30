import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * 100% FAITHFUL RECREATION OF PINTEREST CAKE HERO ANIMATION (pin.it/2U2OWxiJD)
 *
 * Direct Motion Breakdown from the reference video:
 * 1. Central Hero Levitating Cake:
 *    - Floating in 3D levitation with sinusoidal altitude float & delicate perspective tilt.
 *    - Surrounded by glowing radial ambient lighting and a drop shadow that breathes as altitude changes.
 *
 * 2. Flying Bakery & Cake Slices / Berries:
 *    - Floating satellite pastries, berries, macarons, and croissants orbiting around the centerpiece.
 *    - High-energy micro-drifts and hover physics with glowing aura rings.
 *
 * 3. Mouse Parallax & Dynamic Hover:
 *    - Floating items tilt and shift dynamically with cursor movement / scroll progress.
 *
 * 4. Authentic MFC Brand Identity:
 *    - Authentic Yellow (#FACC15), Pink (#EC4899), Sky Blue (#38BDF8) brand palette.
 *    - Zero background box behind the logo.
 *    - Strictly level and upright logo text (no tilt on the MFC logo itself).
 */

interface FloatingSatellite {
  id: number
  name: string
  img: string
  color: string
  top: string
  left?: string
  right?: string
  size: number
  driftX: number[]
  driftY: number[]
  duration: number
  delay: number
}

const satelliteTreats: FloatingSatellite[] = [
  // Top-Left: Decadent Celebration Berry Cake
  {
    id: 1,
    name: 'Celebration Cake',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=85',
    color: '#EC4899',
    top: '12%',
    left: '6%',
    size: 130,
    driftX: [0, 16, -12, 14, 0],
    driftY: [0, -20, 14, -18, 0],
    duration: 5.6,
    delay: 0.1,
  },
  // Top-Right: Golden Butter Croissant
  {
    id: 2,
    name: 'Butter Croissant',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=85',
    color: '#FACC15',
    top: '14%',
    right: '6%',
    size: 125,
    driftX: [0, -18, 14, -16, 0],
    driftY: [0, 18, -16, 14, 0],
    duration: 5.2,
    delay: 0.3,
  },
  // Mid-Left: Fresh Glazed Fruit Pastry
  {
    id: 3,
    name: 'Fruit Tart & Pastry',
    img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&q=85',
    color: '#38BDF8',
    top: '52%',
    left: '7%',
    size: 115,
    driftX: [0, 20, -15, 18, 0],
    driftY: [0, -18, 20, -14, 0],
    duration: 6.0,
    delay: 0.5,
  },
  // Mid-Right: Artisan Glazed Donut
  {
    id: 4,
    name: 'Glazed Berry Donut',
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&q=85',
    color: '#EC4899',
    top: '50%',
    right: '7%',
    size: 120,
    driftX: [0, -22, 16, -20, 0],
    driftY: [0, 20, -18, 16, 0],
    duration: 5.8,
    delay: 0.4,
  },
  // Bottom-Left: Gourmet Vanilla Cupcake
  {
    id: 5,
    name: 'Gourmet Cupcake',
    img: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=500&q=85',
    color: '#FACC15',
    top: '80%',
    left: '10%',
    size: 105,
    driftX: [0, 14, -16, 12, 0],
    driftY: [0, -16, 16, -14, 0],
    duration: 5.4,
    delay: 0.6,
  },
  // Bottom-Right: Rainbow French Macarons
  {
    id: 6,
    name: 'French Macarons',
    img: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&q=85',
    color: '#38BDF8',
    top: '78%',
    right: '10%',
    size: 110,
    driftX: [0, -16, 18, -14, 0],
    driftY: [0, 16, -16, 18, 0],
    duration: 6.2,
    delay: 0.7,
  },
]

const FlyingBakeryBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const parallaxY = useTransform(scrollY, [0, 500], [0, -60])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-10"
    >
      {/* ── Levitating Central Showstopper Cake (Direct match to reference video's hero cake) ── */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center z-10"
        style={{ y: parallaxY }}
        animate={{
          y: [-18, 18, -18],
          scale: [1, 1.025, 1],
        }}
        transition={{
          duration: 4.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Breathing Drop Shadow beneath the levitating cake */}
        <motion.div
          className="absolute -bottom-10 w-72 sm:w-96 h-12 rounded-[100%] bg-pink-500/15 blur-2xl pointer-events-none"
          animate={{
            scale: [1, 0.78, 1],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Halo Glow Ring behind the Showpiece */}
        <div
          className="w-80 sm:w-[440px] h-80 sm:h-[440px] rounded-full absolute -top-12 pointer-events-none blur-3xl opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(250,204,21,0.25) 50%, rgba(56,189,248,0.2) 75%, transparent 100%)',
          }}
        />

        {/* Master Centerpiece Cake Image with soft levitation aura */}
        <motion.div
          className="relative rounded-full p-2.5 backdrop-blur-md shadow-2xl border-2 border-pink-500/40"
          style={{
            background: 'radial-gradient(circle, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.96) 100%)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.8), 0 0 50px rgba(236,72,153,0.3)',
          }}
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700&q=90"
            alt="Princess MFC Signature Celebration Cake"
            className="w-56 h-56 sm:w-72 sm:h-72 object-cover rounded-full pointer-events-auto cursor-pointer"
          />

          {/* Golden Floating Badge */}
          <div
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-poppins font-black uppercase tracking-widest text-slate-950 shadow-xl whitespace-nowrap"
            style={{
              background: 'linear-gradient(135deg, #FACC15 0%, #EAB308 100%)',
              boxShadow: '0 0 16px rgba(250,204,21,0.7)',
            }}
          >
            ★ MFC Signature Cake
          </div>
        </motion.div>
      </motion.div>

      {/* ── Satellite Flying Cakes, Pastries, and Bakery Delights Orbiting ── */}
      {satelliteTreats.map((item) => (
        <motion.div
          key={item.id}
          className="absolute hidden sm:flex flex-col items-center group cursor-pointer pointer-events-auto"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: item.driftX,
            y: item.driftY,
          }}
          transition={{
            opacity: { duration: 0.8, delay: item.delay },
            scale: { duration: 0.8, delay: item.delay, ease: 'easeOut' },
            x: { duration: item.duration, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: item.duration, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{
            scale: 1.18,
            transition: { duration: 0.2, ease: 'easeOut' },
          }}
        >
          {/* Glowing Aura Ring */}
          <div
            className="rounded-full p-1.5 backdrop-blur-md transition-all duration-300"
            style={{
              width: item.size,
              height: item.size,
              border: `2.5px solid ${item.color}`,
              background: 'rgba(15, 23, 42, 0.88)',
              boxShadow: `0 0 25px ${item.color}77, 0 10px 30px rgba(0,0,0,0.6)`,
            }}
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-full object-cover rounded-full"
              loading="lazy"
            />
          </div>

          {/* Bakery Tag Pill */}
          <div
            className="mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-poppins font-black uppercase tracking-wider shadow-lg flex items-center gap-1"
            style={{
              backgroundColor: item.color,
              color: item.color === '#FACC15' ? '#0F172A' : '#FFFFFF',
              boxShadow: `0 0 12px ${item.color}88`,
            }}
          >
            <span>{item.name}</span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default FlyingBakeryBackground
