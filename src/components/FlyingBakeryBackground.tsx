import { motion } from 'framer-motion'

interface FloatingItem {
  id: number
  img: string
  alt: string
  name: string
  size: number
  top: string
  left?: string
  right?: string
  floatDuration: number
  delay: number
  driftY: number[]
  driftX: number[]
  rotateRange: number[]
  scale: number
  blur?: string
  zIndex: number
  badgeColor: string
}

const bakeryElements: FloatingItem[] = [
  // 1. Layered Celebration Chocolate & Berry Cake (Top Left)
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=85',
    alt: 'Decadent Celebration Chocolate Cake',
    name: 'Celebration Cake',
    size: 130,
    top: '12%',
    left: '4%',
    floatDuration: 5.5,
    delay: 0.1,
    driftY: [0, -18, 0, 12, 0],
    driftX: [0, 8, 0, -8, 0],
    rotateRange: [0, 4, 0, -3, 0],
    scale: 1,
    zIndex: 20,
    badgeColor: '#EC4899',
  },
  // 2. Fresh Golden Croissant & Pastry (Top Right)
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=85',
    alt: 'Golden Flaky French Croissants',
    name: 'Butter Croissant',
    size: 120,
    top: '14%',
    right: '5%',
    floatDuration: 6.2,
    delay: 0.3,
    driftY: [0, 16, 0, -14, 0],
    driftX: [0, -10, 0, 8, 0],
    rotateRange: [0, -5, 0, 4, 0],
    scale: 0.95,
    zIndex: 20,
    badgeColor: '#FACC15',
  },
  // 3. Red Velvet & Strawberry Cupcake (Mid Left)
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&q=85',
    alt: 'Red Velvet Gourmet Cake',
    name: 'Red Velvet Pastry',
    size: 110,
    top: '48%',
    left: '2%',
    floatDuration: 5.8,
    delay: 0.5,
    driftY: [0, -14, 0, 14, 0],
    driftX: [0, 12, 0, -6, 0],
    rotateRange: [0, 6, 0, -4, 0],
    scale: 0.9,
    zIndex: 15,
    badgeColor: '#38BDF8',
  },
  // 4. Glazed Doughnut with Sprinkles (Mid Right)
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&q=85',
    alt: 'Pink Frosted Glazed Doughnut',
    name: 'Glazed Doughnut',
    size: 115,
    top: '52%',
    right: '3%',
    floatDuration: 6.5,
    delay: 0.2,
    driftY: [0, 18, 0, -16, 0],
    driftX: [0, -8, 0, 10, 0],
    rotateRange: [0, -6, 0, 5, 0],
    scale: 0.92,
    zIndex: 15,
    badgeColor: '#EC4899',
  },
  // 5. Traditional Indian Gulab Jamun & Sweets Bowl (Bottom Left)
  {
    id: 5,
    img: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=500&q=85',
    alt: 'Fresh MFC Traditional Sweets',
    name: 'Special Sweets',
    size: 110,
    top: '74%',
    left: '6%',
    floatDuration: 6.0,
    delay: 0.6,
    driftY: [0, -15, 0, 12, 0],
    driftX: [0, 6, 0, -8, 0],
    rotateRange: [0, 4, 0, -4, 0],
    scale: 0.88,
    zIndex: 18,
    badgeColor: '#FACC15',
  },
  // 6. Strawberry Cheesecake Slice (Bottom Right)
  {
    id: 6,
    img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=85',
    alt: 'Delicious Berry Cheesecake Slice',
    name: 'Fresh Cheesecake',
    size: 120,
    top: '72%',
    right: '6%',
    floatDuration: 5.6,
    delay: 0.4,
    driftY: [0, 14, 0, -15, 0],
    driftX: [0, -10, 0, 6, 0],
    rotateRange: [0, -4, 0, 6, 0],
    scale: 0.92,
    zIndex: 18,
    badgeColor: '#38BDF8',
  },
]

export const FlyingBakeryBackground = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {bakeryElements.map((item) => (
        <motion.div
          key={item.id}
          className="absolute hidden md:block select-none"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            zIndex: item.zIndex,
            filter: 'drop-shadow(0 15px 25px rgba(0,0,0,0.55)) drop-shadow(0 5px 12px rgba(236,72,153,0.3))',
          }}
          initial={{
            opacity: 0,
            scale: item.scale * 0.4,
            y: item.id % 2 === 0 ? 80 : -80,
          }}
          animate={{
            opacity: 1,
            scale: item.scale,
            y: item.driftY,
            x: item.driftX,
            rotate: item.rotateRange,
          }}
          transition={{
            opacity: { duration: 0.9, delay: item.delay },
            scale: { type: 'spring', stiffness: 220, damping: 20, delay: item.delay },
            y: { duration: item.floatDuration, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
            x: { duration: item.floatDuration * 1.1, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
            rotate: { duration: item.floatDuration * 1.3, repeat: Infinity, ease: 'easeInOut', delay: item.delay },
          }}
        >
          {/* Circular Glowing Bakery Float Disc */}
          <div className="relative group">
            {/* Ambient Tri-Color Glow Ring */}
            <div
              className="absolute -inset-2 rounded-full opacity-60 blur-md pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${item.badgeColor}88 0%, transparent 70%)`,
              }}
            />

            {/* Cake / Bakery Image Container */}
            <div
              className="relative rounded-full overflow-hidden p-1 shadow-2xl backdrop-blur-sm"
              style={{
                width: item.size,
                height: item.size,
                border: `2.5px solid ${item.badgeColor}`,
                background: 'rgba(15, 23, 42, 0.75)',
              }}
            >
              <img
                src={item.img}
                alt={item.alt}
                className="w-full h-full object-cover rounded-full"
                loading="lazy"
              />
            </div>

            {/* Cute Mini Badge Floating Below */}
            <div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[10px] font-poppins font-black whitespace-nowrap shadow-lg uppercase tracking-wider"
              style={{
                backgroundColor: item.badgeColor,
                color: item.badgeColor === '#FACC15' ? '#0F172A' : '#FFFFFF',
                boxShadow: `0 0 12px ${item.badgeColor}99`,
              }}
            >
              {item.name}
            </div>
          </div>
        </motion.div>
      ))}

      {/* Mobile Subtle Floating Treats (Only 2 Corner items for mobile so it never crowds or overflows) */}
      <motion.div
        className="absolute md:hidden top-6 left-3 w-16 h-16 rounded-full overflow-hidden p-0.5 border-2 border-pink-500 shadow-xl"
        style={{ background: 'rgba(15,23,42,0.8)' }}
        animate={{ y: [0, -8, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <img
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&q=80"
          alt="Cake"
          className="w-full h-full object-cover rounded-full"
        />
      </motion.div>

      <motion.div
        className="absolute md:hidden top-8 right-3 w-16 h-16 rounded-full overflow-hidden p-0.5 border-2 border-yellow-400 shadow-xl"
        style={{ background: 'rgba(15,23,42,0.8)' }}
        animate={{ y: [0, 8, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        <img
          src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=200&q=80"
          alt="Pastry"
          className="w-full h-full object-cover rounded-full"
        />
      </motion.div>
    </div>
  )
}

export default FlyingBakeryBackground
