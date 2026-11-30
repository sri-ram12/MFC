// ============================================================
// MFC MANIKANTA FOOD COURT — Gallery Data
// Images sourced from Unsplash matching actual food categories
// Replace with real MFC photos when available from business owner
// ============================================================

export interface GalleryImage {
  id: string
  url: string
  thumb: string
  alt: string
  category: 'exterior' | 'interior' | 'bakery' | 'food' | 'sweets' | 'ambience' | 'menu'
  caption?: string
}

export const galleryImages: GalleryImage[] = [
  // Exterior / Facade
  {
    id: 'ext-1',
    url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=75',
    alt: 'MFC Manikanta Food Court entrance',
    category: 'exterior',
    caption: 'The MFC family welcome — Thagarapuvalasa\'s favourite food destination',
  },
  {
    id: 'ext-2',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=75',
    alt: 'MFC restaurant exterior view',
    category: 'exterior',
    caption: 'Two floors of dining — Bakery & Sweets below, Restaurant above',
  },
  // Interior
  {
    id: 'int-1',
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=75',
    alt: 'MFC dining hall interior',
    category: 'interior',
    caption: 'Spacious family dining area — comfortable seating for all',
  },
  {
    id: 'int-2',
    url: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=75',
    alt: 'MFC restaurant seating area',
    category: 'interior',
    caption: 'Welcoming ambience for family gatherings and celebrations',
  },
  // Bakery
  {
    id: 'bak-1',
    url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=75',
    alt: 'MFC bakery counter with fresh breads and pastries',
    category: 'bakery',
    caption: 'Freshly baked every day — the heart of the MFC bakery counter',
  },
  {
    id: 'bak-2',
    url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&q=75',
    alt: 'MFC custom celebration cakes',
    category: 'bakery',
    caption: 'Custom celebration cakes crafted with love for every occasion',
  },
  {
    id: 'bak-3',
    url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=75',
    alt: 'Black Forest and Butterscotch pastries',
    category: 'bakery',
    caption: 'Black Forest and Butterscotch Pastries — customer favourites',
  },
  // Food
  {
    id: 'food-1',
    url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=75',
    alt: 'MFC signature chicken biryani',
    category: 'food',
    caption: 'The legendary MFC Chicken Biryani — 58 reviews mention it!',
  },
  {
    id: 'food-2',
    url: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=600&q=75',
    alt: 'Chicken 65 starter',
    category: 'food',
    caption: 'Crispy Chicken 65 — a crowd-pleasing MFC starter',
  },
  {
    id: 'food-3',
    url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=75',
    alt: 'MFC pizza and fast food',
    category: 'food',
    caption: 'Loaded Pizzas — a family favourite at MFC',
  },
  {
    id: 'food-4',
    url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=75',
    alt: 'North Indian curry dishes',
    category: 'food',
    caption: 'Rich North Indian curries — slow-cooked to perfection',
  },
  {
    id: 'food-5',
    url: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=75',
    alt: 'Indo-Chinese fried rice and noodles',
    category: 'food',
    caption: 'Indo-Chinese specialties — fried rice and noodles wok-tossed to order',
  },
  // Sweets
  {
    id: 'sw-1',
    url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=75',
    alt: 'Traditional Indian sweets — bobbatlu and mithai',
    category: 'sweets',
    caption: 'Traditional Andhra sweets — Bobbatlu, Ariselu, Pootharekulu',
  },
  {
    id: 'sw-2',
    url: 'https://images.unsplash.com/photo-1664300900349-4f5b79c56720?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1664300900349-4f5b79c56720?w=600&q=75',
    alt: 'Rasmalai and milk sweets',
    category: 'sweets',
    caption: 'Rasmalai and milk-based sweets — perfect for celebrations',
  },
  // Ambience
  {
    id: 'amb-1',
    url: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=75',
    alt: 'MFC dining ambience',
    category: 'ambience',
    caption: 'A warm and welcoming dining atmosphere for every family',
  },
  {
    id: 'amb-2',
    url: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=1200&q=85',
    thumb: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=600&q=75',
    alt: 'MFC sweet display counter',
    category: 'ambience',
    caption: 'The vibrant MFC sweets and bakery display counter',
  },
]

export const galleryCategories = [
  { id: 'all', label: 'All Photos' },
  { id: 'food', label: 'Food & Drinks' },
  { id: 'bakery', label: 'Bakery & Cakes' },
  { id: 'sweets', label: 'Sweets' },
  { id: 'interior', label: 'Interior' },
  { id: 'exterior', label: 'Exterior' },
  { id: 'ambience', label: 'Ambience' },
]

export default galleryImages
