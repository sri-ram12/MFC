// ============================================================
// MFC MANIKANTA FOOD COURT — Food Categories
// Authentic Triple-Color Logo Palette: Yellow (#FACC15), Pink (#EC4899), Sky Blue (#38BDF8)
// ============================================================

export interface FoodCategory {
  id: string
  name: string
  emoji: string
  description: string
  imageUrl: string
  imageAlt: string
  itemCount?: number
  badge?: string
  color: string
}

export const categories: FoodCategory[] = [
  {
    id: 'biryanis',
    name: 'Biryanis',
    emoji: '🍚',
    description: 'Aromatic Hyderabadi-style biryanis — chicken, mutton, prawn & veg varieties',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',
    imageAlt: 'Aromatic biryani with spices',
    badge: 'Signature',
    color: '#FACC15', // MFC Yellow
  },
  {
    id: 'starters',
    name: 'Starters',
    emoji: '🍗',
    description: 'Crispy chicken, tandoori, Manchurian, lollipop — veg & non-veg options',
    imageUrl: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=600&q=80',
    imageAlt: 'Crispy chicken starters',
    badge: 'Popular',
    color: '#EC4899', // MFC Pink
  },
  {
    id: 'bakery',
    name: 'Bakery & Cakes',
    emoji: '🎂',
    description: 'Custom celebration cakes, fresh pastries, puffs, and bakery delights',
    imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&q=80',
    imageAlt: 'Celebration cakes and pastries',
    badge: 'Est. 1996',
    color: '#38BDF8', // MFC Sky Blue
  },
  {
    id: 'sweets',
    name: 'Sweets & Mithai',
    emoji: '🍬',
    description: 'Traditional Indian sweets — Bobbatlu, Ariselu, Pootharekulu, Kaju Undalu',
    imageUrl: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=80',
    imageAlt: 'Traditional Indian sweets and mithai',
    badge: 'Authentic',
    color: '#FACC15', // MFC Yellow
  },
  {
    id: 'chinese',
    name: 'Indo-Chinese',
    emoji: '🥢',
    description: 'Fried rice, noodles, Manchurian, chilli chicken, dragon chicken & more',
    imageUrl: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',
    imageAlt: 'Indo-Chinese fried rice and noodles',
    color: '#EC4899', // MFC Pink
  },
  {
    id: 'north-indian',
    name: 'North Indian',
    emoji: '🫕',
    description: 'Rich gravies, paneer dishes, dal, roti, naan — comfort food classics',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
    imageAlt: 'North Indian curry dishes',
    color: '#38BDF8', // MFC Sky Blue
  },
  {
    id: 'pizza-burgers',
    name: 'Pizza & Burgers',
    emoji: '🍕',
    description: 'Loaded pizzas, juicy burgers, and fast-food favourites for all ages',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
    imageAlt: 'Pizza and burgers',
    color: '#EC4899', // MFC Pink
  },
  {
    id: 'beverages',
    name: 'Beverages & Shakes',
    emoji: '🥤',
    description: 'Thick milkshakes, mocktails, lassi, badam milk and refreshing drinks',
    imageUrl: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=600&q=80',
    imageAlt: 'Milkshakes and beverages',
    color: '#38BDF8', // MFC Sky Blue
  },
]

export default categories
