import type { MenuItem } from '../data/menu'
import WhatsAppButton from './WhatsAppButton'
import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

interface FoodCardProps {
  item: MenuItem
  index?: number
}

const VegBadge = ({ status }: { status: 'veg' | 'nonveg' | 'egg' }) => {
  const configs = {
    veg: { color: 'border-sky-400', dotColor: 'bg-sky-400', label: 'Veg' },
    nonveg: { color: 'border-pink-500', dotColor: 'bg-pink-500', label: 'Non-Veg' },
    egg: { color: 'border-yellow-400', dotColor: 'bg-yellow-400', label: 'Egg' },
  }
  const c = configs[status]

  return (
    <div className={`flex items-center gap-1 border-2 ${c.color} rounded px-1.5 py-0.5 bg-slate-900/5`}>
      <span className={`w-2 h-2 rounded-full ${c.dotColor}`} />
    </div>
  )
}

const FoodCard = ({ item, index = 0 }: FoodCardProps) => {
  const defaultImage = item.veg === 'veg'
    ? 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=75'
    : 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400&q=75'

  const imageSrc = item.imageUrl ?? defaultImage
  const isOutOfStock = item.inStock === false

  return (
    <motion.div
      className={`bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 group card-hover flex flex-col justify-between ${
        isOutOfStock ? 'opacity-80' : ''
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: isOutOfStock ? 0 : -4 }}
    >
      {/* Image container */}
      <div className="img-zoom-wrap relative h-36 sm:h-48 overflow-hidden bg-slate-950">
        <img
          src={imageSrc}
          alt={item.imageAlt ?? item.name}
          className={`w-full h-full object-cover ${isOutOfStock ? 'grayscale opacity-50' : ''}`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Out of Stock overlay badge */}
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/55 backdrop-blur-[1px] z-10">
            <span className="bg-slate-950 border-2 border-pink-500 text-pink-400 text-xs font-poppins font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-lg">
              Out of Stock
            </span>
          </div>
        )}

        {/* Popular badge in Pink/Yellow */}
        {item.popular && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-yellow-400 text-white text-[10px] font-poppins font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
            <Star className="w-2.5 h-2.5 fill-current" />
            Popular
          </div>
        )}

        {/* Enquire only badge in Sky Blue */}
        {item.enquireOnly && (
          <div className="absolute top-3 right-3 bg-slate-900/90 border border-sky-400 text-sky-200 text-[10px] font-poppins font-bold px-2.5 py-1 rounded-full shadow-md">
            Special Order
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-poppins font-bold text-slate-900 text-sm leading-tight flex-1">
              {item.name}
            </h3>
            <VegBadge status={item.veg} />
          </div>

          {item.description && (
            <p className="text-slate-500 text-xs leading-relaxed mb-3 line-clamp-2">
              {item.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <div>
            {item.showPrice && item.price ? (
              <span className="font-poppins font-extrabold text-pink-600 text-base">
                ₹{item.price}
              </span>
            ) : item.priceLabel ? (
              <span className="text-xs text-slate-400 italic font-medium">{item.priceLabel}</span>
            ) : (
              <span className="text-xs text-sky-600 font-bold">Ask for price</span>
            )}
          </div>

          {isOutOfStock ? (
            <span className="flex-1 max-w-[120px] text-center py-2 px-3 rounded-xl bg-slate-100 text-slate-400 text-xs font-poppins font-bold cursor-not-allowed">
              Unavailable
            </span>
          ) : (
            <WhatsAppButton itemName={item.name} variant="card" label="Enquire" className="flex-1 max-w-[120px]" />
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default FoodCard

