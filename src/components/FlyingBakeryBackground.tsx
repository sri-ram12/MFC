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
  color: string
  // Dynamic 2D kinetic trajectory parameters
  driftX: number[]
  driftY: number[]
  duration: number
  delay: number
}

const bakeryElements: FloatingItem[] = [
  // 1. Layered Celebration Chocolate Cake (Top-Left)
  {
    id: 1,
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=85',
    alt: 'Decadent Celebration Chocolate Cake',
    name: 'Celebration Cake',
    size: 135,
    top: '10%',
    left: '4%',
    color: '#EC4899',
    driftX: [0, 18, -10, 14, 0],
    driftY: [0, -22, 16, -18, 0],
    duration: 6.2,
    delay: 0.1,
  },
  // 2. Fresh Golden Croissant (Top-Right)
  {
    id: 2,
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=85',
    alt: 'Golden Flaky French Croissants',
    name: 'Butter Croissant',
    size: 125,
    top: '12%',
    right: '4%',
    color: '#FACC15',
    driftX: [0, -16, 12, -18, 0],
    driftY: [0, 20, -18, 14, 0],
    duration: 5.8,
    delay: 0.3,
  },
  // 3. Strawberry Pastry (Mid-Left)
  {
    id: 3,
    img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&q=85',
    alt: 'Fresh Strawberry Fruit Pastry',
    name: 'Fruit Pastry',
    size: 110,
    top: '50%',
    left: '6%',
    color: '#38BDF8',
    driftX: [0, 22, -14, 18, 0],
    driftY: [0, -16, 22, -12, 0],
    duration: 6.6,
    delay: 0.5,
  },
  // 4. Glazed Artisan Donut (Mid-Right)
  {
    id: 4,
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&q=85',
    alt: 'Glazed Berry Artisan Donuts',
    name: 'Glazed Donut',
    size: 115,
    top: '48%',
    right: '5%',
    color: '#EC4899',
    driftX: [0, -20, 15, -22, 0],
    driftY: [0, 18, -20, 15, 0],
    duration: 6.0,
    delay: 0.4,
  },
  // 5. Classic Vanilla Cupcake (Bottom-Left)
  {
    id: 5,
    img: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=500&q=85',
    alt: 'Festive Gourmet Cupcakes',
    name: 'Gourmet Cupcake',
    size: 100,
    top: '78%',
    left: '8%',
    color: '#FACC15',
    driftX: [0, 14, -18, 12, 0],
    driftY: [0, -18, 14, -16, 0],
    duration: 5.5,
    delay: 0.6,
  },
  // 6. French Macarons (Bottom-Right)
  {
    id: 6,
    img: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&q=85',
    alt: 'Rainbow French Macarons',
    name: 'Rainbow Macarons',
    size: 105,
    top: '76%',
    right: '8%',
    color: '#38BDF8',
    driftX: [0, -14, 18, -12, 0],
    driftY: [0, 16, -14, 20, 0],
    duration: 6.4,
    delay: 0.7,
  },
]

const FlyingBakeryBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-10">
      {bakeryElements.map((item) => (
        <motion.div
          key={item.id}
          className="absolute hidden sm:flex flex-col items-center group cursor-pointer pointer-events-auto"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
          }}
          initial={{
            opacity: 0,
            scale: 0.4,
            y: item.id % 2 === 0 ? 80 : -80,
          }}
          animate={{
            opacity: [0, 1, 1],
            scale: [0.4, 1, 0.98, 1],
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
            transition: { duration: 0.25, ease: 'easeOut' },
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
              alt={item.alt}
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
