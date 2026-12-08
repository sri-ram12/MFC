import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { menuData, type MenuCategory, type MenuItem } from '../data/menu'
import { galleryImages, type GalleryImage } from '../data/gallery'
import { sha256Hex } from '../utils/imageUpload'

export type BannerAccent = 'yellow' | 'pink' | 'blue'

export interface OfferBanner {
  id: string
  title: string          // Bold headline e.g. "Sunday Special"
  subtitle: string       // Script/accent subtitle e.g. "Mutton Biryani"
  offerTag: string       // Highlight badge e.g. "TODAY'S SPECIAL" or "20% OFF"
  description: string    // Short update / offer details
  imageUrl: string
  accentColor: BannerAccent
  active: boolean
  createdAt: string
}

export interface EmergencyStopState {
  active: boolean
  message: string
  activatedAt?: string
}

interface PersistedState {
  menuCategories: MenuCategory[]
  gallery: GalleryImage[]
  banners: OfferBanner[]
  emergencyStop: EmergencyStopState
  adminPasswordHash: string
}

// SHA-256 of default admin passcode (never stored in plaintext)
const DEFAULT_ADMIN_HASH = 'd3d85f63312a5b1b7a1d7e79c4e67b16580865ea13fc4a30a354c7bd0f8ca2f3'
const STORAGE_KEY = 'mfc_site_store_v1'

const defaultBanners: OfferBanner[] = [
  {
    id: 'banner-sunday-biryani',
    title: 'Sunday Special',
    subtitle: 'Mutton Dum Biryani',
    offerTag: "TODAY'S SPECIAL",
    description: 'Slow-cooked aromatic Basmati rice with tender mutton & authentic spices — served hot upstairs & takeaway.',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=85',
    accentColor: 'yellow',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'banner-live-bakery',
    title: 'Fresh Live Bakery',
    subtitle: 'Celebration Cakes',
    offerTag: 'ORDER NOW',
    description: 'Custom birthday & anniversary cakes, Black Forest & Butterscotch pastries baked fresh daily since 1996.',
    imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=800&q=85',
    accentColor: 'pink',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'banner-evening-pizza',
    title: 'Evening Combo',
    subtitle: 'Loaded Pizza & Starters',
    offerTag: 'HOT & FRESH',
    description: 'Crispy starters, Indo-Chinese & oven-fresh pizzas — perfect for family evenings at MFC!',
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=85',
    accentColor: 'blue',
    active: true,
    createdAt: new Date().toISOString(),
  },
]

const defaultEmergencyStop: EmergencyStopState = {
  active: false,
  message: 'MFC Manikanta Food Court website is temporarily paused for urgent updates. Please call us or visit us directly at Thagarapuvalasa!',
}

function getInitialMenu(): MenuCategory[] {
  return menuData.map((cat) => ({
    ...cat,
    items: cat.items.map((item) => ({ ...item, inStock: item.inStock ?? true })),
  }))
}

const BLUE_BANNER_SEED_KEY = 'mfc_blue_banner_seeded_v1'
const MENU_IMAGES_SYNC_KEY = 'mfc_menu_images_sync_v1'

function syncDefaultMenuImages(categories: MenuCategory[]): MenuCategory[] {
  const defaultImageMap = new Map<string, string>()
  for (const cat of menuData) {
    for (const item of cat.items) {
      if (item.imageUrl) defaultImageMap.set(item.id, item.imageUrl)
    }
  }
  return categories.map((cat) => ({
    ...cat,
    items: cat.items.map((item) => {
      const freshUrl = defaultImageMap.get(item.id)
      // Keep custom uploaded data URLs, otherwise refresh default item images
      if (freshUrl && !item.imageUrl?.startsWith('data:')) {
        return { ...item, imageUrl: freshUrl }
      }
      return item
    }),
  }))
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>
      let banners = Array.isArray(parsed.banners) ? parsed.banners : defaultBanners
      const blueBanner = defaultBanners.find((b) => b.accentColor === 'blue')
      if (
        blueBanner &&
        !localStorage.getItem(BLUE_BANNER_SEED_KEY) &&
        !banners.some((b) => b.id === blueBanner.id)
      ) {
        banners = [...banners, blueBanner]
        localStorage.setItem(BLUE_BANNER_SEED_KEY, '1')
      }
      let loadedMenu = Array.isArray(parsed.menuCategories) && parsed.menuCategories.length > 0
        ? parsed.menuCategories
        : getInitialMenu()
      if (!localStorage.getItem(MENU_IMAGES_SYNC_KEY)) {
        loadedMenu = syncDefaultMenuImages(loadedMenu)
        localStorage.setItem(MENU_IMAGES_SYNC_KEY, '1')
      }
      return {
        menuCategories: loadedMenu,
        gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0
          ? parsed.gallery
          : galleryImages,
        banners,
        emergencyStop: parsed.emergencyStop ?? defaultEmergencyStop,
        adminPasswordHash: parsed.adminPasswordHash || DEFAULT_ADMIN_HASH,
      }
    }
  } catch {
    // Fallback to defaults if storage is corrupted
  }
  localStorage.setItem(BLUE_BANNER_SEED_KEY, '1')
  localStorage.setItem(MENU_IMAGES_SYNC_KEY, '1')
  return {
    menuCategories: getInitialMenu(),
    gallery: galleryImages,
    banners: defaultBanners,
    emergencyStop: defaultEmergencyStop,
    adminPasswordHash: DEFAULT_ADMIN_HASH,
  }
}

interface StoreContextValue {
  menuCategories: MenuCategory[]
  gallery: GalleryImage[]
  banners: OfferBanner[]
  emergencyStop: EmergencyStopState

  // Menu actions
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void
  updateMenuItem: (categoryId: string, itemId: string, updates: Partial<MenuItem>) => void
  deleteMenuItem: (categoryId: string, itemId: string) => void
  toggleItemStock: (categoryId: string, itemId: string) => void

  // Gallery actions
  addGalleryImage: (img: Omit<GalleryImage, 'id'>) => void
  deleteGalleryImage: (id: string) => void

  // Banner actions
  addBanner: (banner: Omit<OfferBanner, 'id' | 'createdAt'>) => void
  updateBanner: (id: string, updates: Partial<OfferBanner>) => void
  deleteBanner: (id: string) => void
  toggleBannerActive: (id: string) => void

  // Emergency stop
  setEmergencyStop: (active: boolean, message?: string) => void

  // Auth & backup
  verifyAdminPassword: (password: string) => Promise<boolean>
  updateAdminPassword: (newPassword: string) => Promise<void>
  exportStateJson: () => string
  importStateJson: (jsonStr: string) => boolean
  resetToDefaults: () => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<PersistedState>(() => loadState())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (err) {
      console.error('Failed to persist MFC store to localStorage:', err)
    }
  }, [state])

  // Listen for changes from other tabs in real-time
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        setState(loadState())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    const newItem: MenuItem = { ...item, id, inStock: item.inStock ?? true }
    setState((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((cat) =>
        cat.id === item.category ? { ...cat, items: [newItem, ...cat.items] } : cat
      ),
    }))
  }

  const updateMenuItem = (categoryId: string, itemId: string, updates: Partial<MenuItem>) => {
    setState((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              items: cat.items.map((item) => (item.id === itemId ? { ...item, ...updates } : item)),
            }
          : cat
      ),
    }))
  }

  const deleteMenuItem = (categoryId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((cat) =>
        cat.id === categoryId
          ? { ...cat, items: cat.items.filter((item) => item.id !== itemId) }
          : cat
      ),
    }))
  }

  const toggleItemStock = (categoryId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      menuCategories: prev.menuCategories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              items: cat.items.map((item) =>
                item.id === itemId ? { ...item, inStock: item.inStock === false ? true : false } : item
              ),
            }
          : cat
      ),
    }))
  }

  const addGalleryImage = (img: Omit<GalleryImage, 'id'>) => {
    const id = `gal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setState((prev) => ({
      ...prev,
      gallery: [{ ...img, id }, ...prev.gallery],
    }))
  }

  const deleteGalleryImage = (id: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((img) => img.id !== id),
    }))
  }

  const addBanner = (banner: Omit<OfferBanner, 'id' | 'createdAt'>) => {
    const id = `banner-${Date.now()}`
    setState((prev) => ({
      ...prev,
      banners: [{ ...banner, id, createdAt: new Date().toISOString() }, ...prev.banners],
    }))
  }

  const updateBanner = (id: string, updates: Partial<OfferBanner>) => {
    setState((prev) => ({
      ...prev,
      banners: prev.banners.map((b) => (b.id === id ? { ...b, ...updates } : b)),
    }))
  }

  const deleteBanner = (id: string) => {
    setState((prev) => ({
      ...prev,
      banners: prev.banners.filter((b) => b.id !== id),
    }))
  }

  const toggleBannerActive = (id: string) => {
    setState((prev) => ({
      ...prev,
      banners: prev.banners.map((b) => (b.id === id ? { ...b, active: !b.active } : b)),
    }))
  }

  const setEmergencyStop = (active: boolean, message?: string) => {
    setState((prev) => ({
      ...prev,
      emergencyStop: {
        active,
        message: message ?? prev.emergencyStop.message,
        activatedAt: active ? new Date().toISOString() : undefined,
      },
    }))
  }

  const verifyAdminPassword = async (password: string): Promise<boolean> => {
    const hash = await sha256Hex(password)
    return hash === state.adminPasswordHash
  }

  const updateAdminPassword = async (newPassword: string): Promise<void> => {
    const hash = await sha256Hex(newPassword)
    setState((prev) => ({ ...prev, adminPasswordHash: hash }))
  }

  const exportStateJson = () => JSON.stringify(state, null, 2)

  const importStateJson = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr) as Partial<PersistedState>
      if (!Array.isArray(parsed.menuCategories) || !Array.isArray(parsed.gallery)) {
        return false
      }
      setState({
        menuCategories: parsed.menuCategories,
        gallery: parsed.gallery,
        banners: Array.isArray(parsed.banners) ? parsed.banners : defaultBanners,
        emergencyStop: parsed.emergencyStop ?? defaultEmergencyStop,
        adminPasswordHash: parsed.adminPasswordHash || state.adminPasswordHash,
      })
      return true
    } catch {
      return false
    }
  }

  const resetToDefaults = () => {
    setState({
      menuCategories: getInitialMenu(),
      gallery: galleryImages,
      banners: defaultBanners,
      emergencyStop: defaultEmergencyStop,
      adminPasswordHash: state.adminPasswordHash,
    })
  }

  return (
    <StoreContext.Provider
      value={{
        menuCategories: state.menuCategories,
        gallery: state.gallery,
        banners: state.banners,
        emergencyStop: state.emergencyStop,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        toggleItemStock,
        addGalleryImage,
        deleteGalleryImage,
        addBanner,
        updateBanner,
        deleteBanner,
        toggleBannerActive,
        setEmergencyStop,
        verifyAdminPassword,
        updateAdminPassword,
        exportStateJson,
        importStateJson,
        resetToDefaults,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
