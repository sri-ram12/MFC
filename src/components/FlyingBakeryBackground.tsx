import { motion } from 'framer-motion'

/**
 * FlyingBakeryBackground:
 * - Removed the giant central cake float animation per request.
 * - Retains subtle, elegant background floating bakery treats (croissants, pastries, donuts, macarons)
 *   in the outer perimeter so the central MFC logo is the undisputed center of attraction.
 */

interface FloatingItem {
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

const satelliteTreats: FloatingItem[] = [
  // Top-Left: Celebration Cake
  {
    id: 1,
    name: 'Celebration Cake',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=85',
    color: '#EC4899',
    top: '12%',
    left: '5%',
    size: 110,
    driftX: [0, 14, -10, 12, 0],
    driftY: [0, -18, 12, -15, 0],
    duration: 6.0,
    delay: 0.1,
  },
  // Top-Right: Butter Croissant
  {
    id: 2,
    name: 'Butter Croissant',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=85',
    color: '#FACC15',
    top: '14%',
    right: '5%',
    size: 105,
    driftX: [0, -16, 12, -14, 0],
    driftY: [0, 16, -14, 12, 0],
    duration: 5.5,
    delay: 0.3,
  },
  // Mid-Left: Fresh Fruit Pastry
  {
    id: 3,
    name: 'Fruit Tart & Pastry',
    img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&q=85',
    color: '#38BDF8',
    top: '56%',
    left: '6%',
    size: 100,
    driftX: [0, 18, -12, 16, 0],
    driftY: [0, -16, 18, -12, 0],
    duration: 6.2,
    delay: 0.5,
  },
  // Mid-Right: Glazed Artisan Donut
  {
    id: 4,
    name: 'Glazed Donut',
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&q=85',
    color: '#EC4899',
    top: '54%',
    right: '6%',
    size: 105,
    driftX: [0, -18, 14, -16, 0],
    driftY: [0, 18, -16, 14, 0],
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
    left: '8%',
    size: 95,
    driftX: [0, 12, -14, 10, 0],
    driftY: [0, -14, 14, -12, 0],
    duration: 5.6,
    delay: 0.6,
  },
  // Bottom-Right: Rainbow Macarons
  {
    id: 6,
    name: 'Rainbow Macarons',
    img: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&q=85',
    color: '#38BDF8',
    top: '78%',
    right: '8%',
    size: 100,
    driftX: [0, -14, 16, -12, 0],
    driftY: [0, 14, -14, 16, 0],
    duration: 6.4,
    delay: 0.7,
  },
]

const FlyingBakeryBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-10">
      {/* Perimeter Ambient Bakery Treats */}
      {satelliteTreats.map((item) => (
        <motion.div
          key={item.id}
          className="absolute hidden sm:flex flex-col items-center group cursor-pointer pointer-events-auto"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          initial={{ opacity: 0, scale: 0.4 }}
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
            scale: 1.15,
            transition: { duration: 0.2, ease: 'easeOut' },
          }}
        >
          {/* Glowing Aura Ring */}
          <div
            className="rounded-full p-1.5 backdrop-blur-md transition-all duration-300"
            style={{
              width: item.size,
              height: item.size,
              border: `2px solid ${item.color}`,
              background: 'rgba(15, 23, 42, 0.88)',
              boxShadow: `0 0 20px ${item.color}66, 0 8px 24px rgba(0,0,0,0.6)`,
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
            className="mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-poppins font-black uppercase tracking-wider shadow-lg flex items-center gap-1"
            style={{
              backgroundColor: item.color,
              color: item.color === '#FACC15' ? '#0F172A' : '#FFFFFF',
              boxShadow: `0 0 10px ${item.color}77`,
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
