import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Lock,
  LogOut,
  ShieldAlert,
  Plus,
  Trash2,
  Upload,
  Link as LinkIcon,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Sparkles,
  Image as ImageIcon,
  UtensilsCrossed,
  Power,
  KeyRound,
  Download,
  RotateCcw,
  Home,
} from 'lucide-react'
import { useStore, type BannerAccent, type OfferBanner } from '../context/StoreContext'
import { OfferBannerCard } from '../components/OfferBannerSection'
import { compressImageFile } from '../utils/imageUpload'
import type { VegStatus } from '../data/menu'
import type { GalleryImage } from '../data/gallery'

const AUTH_SESSION_KEY = 'mfc_admin_authed_v1'
const LOCKOUT_KEY = 'mfc_admin_lockout_v1'

type AdminTab = 'menu' | 'banners' | 'gallery' | 'emergency' | 'security'

const Admin = () => {
  const {
    menuCategories,
    gallery,
    banners,
    emergencyStop,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    toggleItemStock,
    addGalleryImage,
    deleteGalleryImage,
    addBanner,
    deleteBanner,
    toggleBannerActive,
    setEmergencyStop,
    verifyAdminPassword,
    updateAdminPassword,
    exportStateJson,
    importStateJson,
    resetToDefaults,
  } = useStore()

  // ── Auth State ─────────────────────────────────────────────
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(AUTH_SESSION_KEY) === '1')
  const [passcode, setPasscode] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [authError, setAuthError] = useState('')
  const [failedAttempts, setFailedAttempts] = useState(0)
  const [lockoutUntil, setLockoutUntil] = useState<number>(() => {
    const saved = Number(localStorage.getItem(LOCKOUT_KEY) || 0)
    return saved > Date.now() ? saved : 0
  })
  const [nowTick, setNowTick] = useState(Date.now())

  useEffect(() => {
    if (lockoutUntil <= Date.now()) return
    const timer = window.setInterval(() => {
      const now = Date.now()
      setNowTick(now)
      if (now >= lockoutUntil) {
        setLockoutUntil(0)
        setFailedAttempts(0)
        localStorage.removeItem(LOCKOUT_KEY)
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [lockoutUntil])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (lockoutUntil > Date.now()) return
    setAuthError('')

    const ok = await verifyAdminPassword(passcode)
    if (ok) {
      sessionStorage.setItem(AUTH_SESSION_KEY, '1')
      setAuthed(true)
      setPasscode('')
      setFailedAttempts(0)
      localStorage.removeItem(LOCKOUT_KEY)
    } else {
      const nextFails = failedAttempts + 1
      setFailedAttempts(nextFails)
      if (nextFails >= 5) {
        const until = Date.now() + 60_000
        setLockoutUntil(until)
        localStorage.setItem(LOCKOUT_KEY, String(until))
        setAuthError('Too many failed attempts. Locked for 60 seconds.')
      } else {
        setAuthError(`Invalid passcode. ${5 - nextFails} attempts remaining.`)
      }
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_SESSION_KEY)
    setAuthed(false)
  }

  // ── Dashboard State ────────────────────────────────────────
  const [activeTab, setActiveTab] = useState<AdminTab>('menu')
  const [toast, setToast] = useState<string | null>(null)
  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 3000)
  }

  // Menu tab state
  const [menuSearch, setMenuSearch] = useState('')
  const [menuCatFilter, setMenuCatFilter] = useState('all')
  const [showAddItem, setShowAddItem] = useState(false)
  const [newItemName, setNewItemName] = useState('')
  const [newItemCat, setNewItemCat] = useState(menuCategories[0]?.id ?? 'pastries-cakes')
  const [newItemVeg, setNewItemVeg] = useState<VegStatus>('veg')
  const [newItemPrice, setNewItemPrice] = useState('')
  const [newItemShowPrice, setNewItemShowPrice] = useState(true)
  const [newItemPopular, setNewItemPopular] = useState(false)
  const [newItemDesc, setNewItemDesc] = useState('')
  const [newItemImage, setNewItemImage] = useState('')
  const [newItemImgMode, setNewItemImgMode] = useState<'upload' | 'url'>('upload')

  // Banner tab state
  const [bTitle, setBTitle] = useState('Sunday Special')
  const [bSubtitle, setBSubtitle] = useState('Mutton Dum Biryani')
  const [bTag, setBTag] = useState('20% OFF TODAY')
  const [bDesc, setBDesc] = useState('Freshly prepared today at MFC Thagarapuvalasa. Dine-in & Takeaway!')
  const [bAccent, setBAccent] = useState<BannerAccent>('yellow')
  const [bImage, setBImage] = useState('https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=85')
  const [bImgMode, setBImgMode] = useState<'upload' | 'url'>('upload')

  // Gallery tab state
  const [gImage, setGImage] = useState('')
  const [gImgMode, setGImgMode] = useState<'upload' | 'url'>('upload')
  const [gCat, setGCat] = useState<GalleryImage['category']>('food')
  const [gCaption, setGCaption] = useState('')

  // Emergency tab state
  const [emMessage, setEmMessage] = useState(emergencyStop.message)
  const [confirmEmergency, setConfirmEmergency] = useState(false)

  // Security tab state
  const [currPass, setCurrPass] = useState('')
  const [newPass, setNewPass] = useState('')
  const [passMsg, setPassMsg] = useState('')
  const importRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await compressImageFile(file)
      setter(dataUrl)
      showToast('Image uploaded & compressed!')
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to upload image')
    }
  }

  // ── Login Gate View ────────────────────────────────────────
  if (!authed) {
    const remainingSec = Math.max(0, Math.ceil((lockoutUntil - nowTick) / 1000))
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 section-accent-strip" />
        <div
          className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #FACC15 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)' }}
        />

        <div className="relative z-10 w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-950 border border-pink-500/40 mx-auto mb-5">
            <Lock className="w-7 h-7 text-pink-400" />
          </div>

          <h1 className="text-2xl font-black text-center mb-1">
            <span className="text-yellow-400">M</span>
            <span className="text-pink-500">F</span>
            <span className="text-sky-400">C</span> Admin Control
          </h1>
          <p className="text-slate-400 text-xs text-center mb-6 font-poppins">
            Authorized Personnel Only · Customers cannot access this portal
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-poppins font-bold text-slate-300 mb-1.5">
                Admin Passcode
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  disabled={remainingSec > 0}
                  placeholder="Enter secure passcode"
                  className="w-full bg-slate-950 border border-slate-700 focus:border-pink-500 rounded-xl px-4 py-3 text-sm text-white outline-none pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label="Toggle passcode visibility"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="text-xs text-pink-400 bg-pink-500/10 border border-pink-500/30 rounded-xl px-3 py-2 font-medium">
                {authError}
              </div>
            )}

            {remainingSec > 0 && (
              <div className="text-xs text-yellow-300 bg-yellow-400/10 border border-yellow-400/30 rounded-xl px-3 py-2 font-bold text-center">
                Locked out. Try again in {remainingSec}s
              </div>
            )}

            <button
              type="submit"
              disabled={remainingSec > 0}
              className="w-full btn-primary justify-center py-3 disabled:opacity-50"
            >
              Unlock Admin Portal
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="text-xs text-slate-400 hover:text-sky-400 inline-flex items-center gap-1">
              <Home className="w-3.5 h-3.5" /> Return to Customer Website
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // ── Authenticated Admin Dashboard ──────────────────────────
  const previewBanner: OfferBanner = {
    id: 'preview',
    title: bTitle || 'Today Special',
    subtitle: bSubtitle || 'MFC Delicacy',
    offerTag: bTag,
    description: bDesc,
    imageUrl: bImage,
    accentColor: bAccent,
    active: true,
    createdAt: '',
  }

  const handleAddItemSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newItemName.trim()) return
    const numericPrice = newItemPrice ? Number(newItemPrice) : undefined
    addMenuItem({
      name: newItemName.trim(),
      category: newItemCat,
      veg: newItemVeg,
      price: numericPrice,
      verified: true,
      showPrice: Boolean(numericPrice && newItemShowPrice),
      popular: newItemPopular,
      description: newItemDesc.trim() || undefined,
      imageUrl: newItemImage.trim() || undefined,
      imageAlt: newItemName.trim(),
      inStock: true,
    })
    setNewItemName('')
    setNewItemPrice('')
    setNewItemDesc('')
    setNewItemImage('')
    setShowAddItem(false)
    showToast('New menu item added!')
  }

  const handleAddBannerSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!bTitle.trim()) return
    addBanner({
      title: bTitle.trim(),
      subtitle: bSubtitle.trim(),
      offerTag: bTag.trim(),
      description: bDesc.trim(),
      imageUrl: bImage.trim(),
      accentColor: bAccent,
      active: true,
    })
    showToast('Offer banner published to Home page!')
  }

  const handleAddGallerySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!gImage.trim()) return
    addGalleryImage({
      url: gImage.trim(),
      thumb: gImage.trim(),
      alt: gCaption.trim() || 'MFC Manikanta Food Court',
      category: gCat,
      caption: gCaption.trim() || undefined,
    })
    setGImage('')
    setGCaption('')
    showToast('Photo added to Gallery!')
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPassMsg('')
    const ok = await verifyAdminPassword(currPass)
    if (!ok) {
      setPassMsg('Current passcode is incorrect.')
      return
    }
    if (newPass.length < 6) {
      setPassMsg('New passcode must be at least 6 characters.')
      return
    }
    await updateAdminPassword(newPass)
    setCurrPass('')
    setNewPass('')
    setPassMsg('Passcode updated securely!')
  }

  const visibleMenuCategories = menuCategories.filter(
    (c) => menuCatFilter === 'all' || c.id === menuCatFilter
  )

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      <div className="h-1 section-accent-strip" />

      {/* Toast notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-slate-900 border-2 border-yellow-400 text-yellow-300 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-poppins font-bold">
          {toast}
        </div>
      )}

      {/* Top Admin Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-poppins font-black text-xl">
              <span className="text-yellow-400">M</span>
              <span className="text-pink-500">F</span>
              <span className="text-sky-400">C</span>
            </span>
            <span className="text-xs font-poppins font-bold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-full">
              Admin Control
            </span>
            {emergencyStop.active && (
              <span className="text-[11px] font-poppins font-black bg-pink-500 text-white px-2.5 py-1 rounded-full animate-pulse">
                SITE STOPPED
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="text-xs font-poppins font-bold text-slate-300 hover:text-sky-400 bg-slate-800 px-3 py-2 rounded-xl flex items-center gap-1.5"
            >
              <Home className="w-3.5 h-3.5" /> View Site
            </Link>
            <button
              onClick={handleLogout}
              className="text-xs font-poppins font-bold text-pink-400 hover:text-white bg-slate-800 hover:bg-pink-500/20 border border-pink-500/30 px-3 py-2 rounded-xl flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" /> Lock
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-2 py-2.5 overflow-x-auto">
          {[
            { id: 'menu' as const, label: 'Menu & Stock', icon: UtensilsCrossed },
            { id: 'banners' as const, label: 'Offer Banners', icon: Sparkles },
            { id: 'gallery' as const, label: 'Gallery Photos', icon: ImageIcon },
            { id: 'emergency' as const, label: 'Emergency Stop', icon: Power },
            { id: 'security' as const, label: 'Security & Backup', icon: KeyRound },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-poppins font-bold transition-all ${
                activeTab === id
                  ? 'bg-gradient-to-r from-yellow-400 via-pink-500 to-sky-400 text-slate-950 shadow-md'
                  : 'bg-slate-800/80 text-slate-300 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ═══ TAB 1: MENU, PRICES & STOCK ═══ */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black">Menu Items, Prices &amp; Stock</h2>
                <p className="text-slate-400 text-xs">
                  Add new items (upload from device gallery or paste link), adjust prices, or toggle In Stock / Out of Stock.
                </p>
              </div>
              <button
                onClick={() => setShowAddItem(!showAddItem)}
                className="btn-primary text-xs py-2.5 px-5"
              >
                <Plus className="w-4 h-4" />
                {showAddItem ? 'Close Form' : 'Add New Item'}
              </button>
            </div>

            {/* Add Item Form */}
            {showAddItem && (
              <form
                onSubmit={handleAddItemSubmit}
                className="bg-slate-900 border border-pink-500/40 rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-poppins font-bold text-lg text-yellow-400">Upload New Menu Item</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-slate-300 mb-1 font-bold">Item Name *</label>
                    <input
                      type="text"
                      value={newItemName}
                      onChange={(e) => setNewItemName(e.target.value)}
                      placeholder="e.g. Special Mutton Biryani"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-pink-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1 font-bold">Category</label>
                    <select
                      value={newItemCat}
                      onChange={(e) => setNewItemCat(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-pink-500"
                    >
                      {menuCategories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.icon} {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1 font-bold">Type</label>
                    <select
                      value={newItemVeg}
                      onChange={(e) => setNewItemVeg(e.target.value as VegStatus)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-pink-500"
                    >
                      <option value="veg">Veg</option>
                      <option value="nonveg">Non-Veg</option>
                      <option value="egg">Egg</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1 font-bold">Price (₹)</label>
                    <input
                      type="number"
                      min="0"
                      value={newItemPrice}
                      onChange={(e) => setNewItemPrice(e.target.value)}
                      placeholder="e.g. 260"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-pink-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-slate-300 mb-1 font-bold">Description</label>
                    <input
                      type="text"
                      value={newItemDesc}
                      onChange={(e) => setNewItemDesc(e.target.value)}
                      placeholder="Short mouth-watering description..."
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-pink-500"
                    />
                  </div>
                </div>

                {/* Image Upload OR Link */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-300">Item Image:</span>
                    <button
                      type="button"
                      onClick={() => setNewItemImgMode('upload')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                        newItemImgMode === 'upload' ? 'bg-pink-500 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Upload className="w-3 h-3" /> Device Gallery
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewItemImgMode('url')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                        newItemImgMode === 'url' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <LinkIcon className="w-3 h-3" /> Image Link
                    </button>
                  </div>

                  {newItemImgMode === 'upload' ? (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, setNewItemImage)}
                      className="block w-full text-xs text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-yellow-400 file:text-slate-950 hover:file:bg-yellow-300"
                    />
                  ) : (
                    <input
                      type="url"
                      value={newItemImage}
                      onChange={(e) => setNewItemImage(e.target.value)}
                      placeholder="https://example.com/food-photo.jpg"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-sky-400"
                    />
                  )}

                  {newItemImage && (
                    <img src={newItemImage} alt="Preview" className="h-24 w-24 object-cover rounded-xl border border-slate-700" />
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-5 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newItemShowPrice}
                      onChange={(e) => setNewItemShowPrice(e.target.checked)}
                      className="accent-pink-500"
                    />
                    Show price to customers
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newItemPopular}
                      onChange={(e) => setNewItemPopular(e.target.checked)}
                      className="accent-yellow-400"
                    />
                    Mark as Popular (Home Page)
                  </label>
                </div>

                <button type="submit" className="btn-primary text-xs py-2.5 px-6">
                  Save Item to Menu
                </button>
              </form>
            )}

            {/* Search & Category Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                placeholder="Search any dish..."
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-pink-500"
              />
              <select
                value={menuCatFilter}
                onChange={(e) => setMenuCatFilter(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400"
              >
                <option value="all">All Categories</option>
                {menuCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.icon} {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Menu Items List */}
            <div className="space-y-6">
              {visibleMenuCategories.map((cat) => {
                const items = cat.items.filter((i) =>
                  !menuSearch.trim() || i.name.toLowerCase().includes(menuSearch.toLowerCase())
                )
                if (items.length === 0) return null
                return (
                  <div key={cat.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    <div className="px-5 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                      <h3 className="font-poppins font-bold text-sm text-yellow-400">
                        {cat.icon} {cat.name} ({items.length})
                      </h3>
                    </div>
                    <div className="divide-y divide-slate-800">
                      {items.map((item) => {
                        const inStock = item.inStock !== false
                        return (
                          <div
                            key={item.id}
                            className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-800/40"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={item.imageUrl || 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=60'}
                                alt={item.name}
                                className={`w-12 h-12 rounded-xl object-cover flex-shrink-0 border border-slate-700 ${
                                  !inStock ? 'grayscale opacity-50' : ''
                                }`}
                              />
                              <div className="min-w-0">
                                <div className="font-poppins font-bold text-sm text-white truncate">
                                  {item.name}
                                </div>
                                <div className="text-[11px] text-slate-400 truncate">
                                  {item.veg.toUpperCase()} {item.popular ? '· ★ Popular' : ''}
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                              {/* Price Editor */}
                              <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-1.5">
                                <span className="text-xs text-slate-400">₹</span>
                                <input
                                  type="number"
                                  min="0"
                                  value={item.price ?? ''}
                                  placeholder="--"
                                  onChange={(e) => {
                                    const val = e.target.value ? Number(e.target.value) : undefined
                                    updateMenuItem(cat.id, item.id, {
                                      price: val,
                                      showPrice: Boolean(val),
                                    })
                                  }}
                                  className="w-16 bg-transparent text-xs font-bold text-white outline-none"
                                />
                              </div>

                              {/* Show Price Toggle */}
                              <button
                                onClick={() =>
                                  updateMenuItem(cat.id, item.id, { showPrice: !item.showPrice })
                                }
                                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border ${
                                  item.showPrice
                                    ? 'bg-sky-400/15 border-sky-400/40 text-sky-300'
                                    : 'bg-slate-800 border-slate-700 text-slate-400'
                                }`}
                              >
                                {item.showPrice ? 'Price Visible' : 'Price Hidden'}
                              </button>

                              {/* In Stock / Out of Stock Toggle */}
                              <button
                                onClick={() => toggleItemStock(cat.id, item.id)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-poppins font-bold flex items-center gap-1.5 border transition-colors ${
                                  inStock
                                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                    : 'bg-pink-500/20 border-pink-500/50 text-pink-300'
                                }`}
                              >
                                {inStock ? (
                                  <>
                                    <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-3.5 h-3.5" /> Out of Stock
                                  </>
                                )}
                              </button>

                              {/* Delete */}
                              <button
                                onClick={() => {
                                  deleteMenuItem(cat.id, item.id)
                                  showToast(`Removed ${item.name}`)
                                }}
                                className="p-2 rounded-xl bg-slate-800 hover:bg-pink-500/20 text-slate-400 hover:text-pink-400"
                                aria-label={`Delete ${item.name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ═══ TAB 2: OFFER BANNERS ═══ */}
        {activeTab === 'banners' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-black">MFC Offer &amp; Update Banners</h2>
              <p className="text-slate-400 text-xs">
                Create diagonal promo banners in the MFC triple-color theme. Active banners appear on the Home page immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Create Banner Form */}
              <form
                onSubmit={handleAddBannerSubmit}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4"
              >
                <h3 className="font-poppins font-bold text-lg text-yellow-400">Create New Offer Banner</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Main Title *</label>
                    <input
                      type="text"
                      value={bTitle}
                      onChange={(e) => setBTitle(e.target.value)}
                      placeholder="Sunday Special"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-pink-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Dish / Highlight</label>
                    <input
                      type="text"
                      value={bSubtitle}
                      onChange={(e) => setBSubtitle(e.target.value)}
                      placeholder="Mutton Dum Biryani"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-pink-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Offer Badge</label>
                    <input
                      type="text"
                      value={bTag}
                      onChange={(e) => setBTag(e.target.value)}
                      placeholder="20% OFF / TODAY'S SPECIAL"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-pink-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">MFC Theme Color</label>
                    <div className="flex gap-2">
                      {(['yellow', 'pink', 'blue'] as const).map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setBAccent(color)}
                          className={`flex-1 py-2 rounded-xl text-xs font-poppins font-bold capitalize border-2 ${
                            bAccent === color ? 'border-white' : 'border-transparent opacity-60'
                          }`}
                          style={{
                            backgroundColor:
                              color === 'yellow' ? '#FACC15' : color === 'pink' ? '#EC4899' : '#38BDF8',
                            color: color === 'pink' ? '#FFFFFF' : '#0F172A',
                          }}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Offer Details</label>
                  <textarea
                    rows={2}
                    value={bDesc}
                    onChange={(e) => setBDesc(e.target.value)}
                    placeholder="Short description of today's offer..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-pink-500"
                  />
                </div>

                {/* Dish Image Upload or Link */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-300">Dish Photo:</span>
                    <button
                      type="button"
                      onClick={() => setBImgMode('upload')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                        bImgMode === 'upload' ? 'bg-pink-500 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Upload className="w-3 h-3" /> Device Gallery
                    </button>
                    <button
                      type="button"
                      onClick={() => setBImgMode('url')}
                      className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                        bImgMode === 'url' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      <LinkIcon className="w-3 h-3" /> Image Link
                    </button>
                  </div>

                  {bImgMode === 'upload' ? (
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, setBImage)}
                      className="block w-full text-xs text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-yellow-400 file:text-slate-950"
                    />
                  ) : (
                    <input
                      type="url"
                      value={bImage}
                      onChange={(e) => setBImage(e.target.value)}
                      placeholder="https://example.com/biryani.jpg"
                      className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-sm outline-none focus:border-sky-400"
                    />
                  )}
                </div>

                <button type="submit" className="btn-primary w-full justify-center py-3">
                  <Sparkles className="w-4 h-4" /> Publish Banner to Home Page
                </button>
              </form>

              {/* Live Preview */}
              <div>
                <div className="text-xs font-poppins font-bold text-sky-400 uppercase tracking-wider mb-3 text-center">
                  Live Banner Preview (MFC Theme)
                </div>
                <OfferBannerCard banner={previewBanner} />
              </div>
            </div>

            {/* Active / Saved Banners List */}
            <div className="space-y-3">
              <h3 className="font-poppins font-bold text-lg">Published Banners ({banners.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {banners.map((b) => (
                  <div
                    key={b.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={b.imageUrl}
                        alt={b.title}
                        className="w-14 h-14 rounded-full object-cover border-2 border-slate-700 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-poppins font-bold text-sm truncate">
                          {b.title} — <span className="text-pink-400">{b.subtitle}</span>
                        </div>
                        <div className="text-xs text-slate-400 truncate">{b.offerTag}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => toggleBannerActive(b.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                          b.active
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {b.active ? 'Active' : 'Hidden'}
                      </button>
                      <button
                        onClick={() => deleteBanner(b.id)}
                        className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-pink-400"
                        aria-label="Delete banner"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══ TAB 3: GALLERY PHOTOS ═══ */}
        {activeTab === 'gallery' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-black">Gallery Photo Control</h2>
              <p className="text-slate-400 text-xs">
                Upload photos from your device gallery or via image URLs.
              </p>
            </div>

            <form
              onSubmit={handleAddGallerySubmit}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-300">Source:</span>
                <button
                  type="button"
                  onClick={() => setGImgMode('upload')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 ${
                    gImgMode === 'upload' ? 'bg-pink-500 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" /> Device Gallery
                </button>
                <button
                  type="button"
                  onClick={() => setGImgMode('url')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 ${
                    gImgMode === 'url' ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  <LinkIcon className="w-3.5 h-3.5" /> Image Link
                </button>
              </div>

              {gImgMode === 'upload' ? (
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, setGImage)}
                  className="block w-full text-xs text-slate-300 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-yellow-400 file:text-slate-950"
                />
              ) : (
                <input
                  type="url"
                  value={gImage}
                  onChange={(e) => setGImage(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-sky-400"
                />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Category</label>
                  <select
                    value={gCat}
                    onChange={(e) => setGCat(e.target.value as GalleryImage['category'])}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none"
                  >
                    <option value="food">Food &amp; Biryani</option>
                    <option value="bakery">Bakery &amp; Cakes</option>
                    <option value="sweets">Sweets &amp; Mithai</option>
                    <option value="interior">Interior</option>
                    <option value="exterior">Exterior</option>
                    <option value="ambience">Ambience</option>
                    <option value="menu">Menu</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Caption</label>
                  <input
                    type="text"
                    value={gCaption}
                    onChange={(e) => setGCaption(e.target.value)}
                    placeholder="Freshly baked at MFC..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>

              {gImage && (
                <img src={gImage} alt="Preview" className="h-28 rounded-xl object-cover border border-slate-700" />
              )}

              <button type="submit" className="btn-primary text-xs py-2.5 px-6">
                <Plus className="w-4 h-4" /> Add Photo to Gallery
              </button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.map((img) => (
                <div key={img.id} className="relative group rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                  <img src={img.thumb} alt={img.alt} className="w-full h-40 object-cover" />
                  <div className="p-2.5 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-300 truncate">{img.caption || img.alt}</span>
                    <button
                      onClick={() => {
                        deleteGalleryImage(img.id)
                        showToast('Gallery photo deleted')
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-pink-400 flex-shrink-0"
                      aria-label="Delete photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ TAB 4: ONE-TIME EMERGENCY STOP ═══ */}
        {activeTab === 'emergency' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div
              className={`rounded-3xl p-8 border-2 ${
                emergencyStop.active
                  ? 'bg-pink-950/30 border-pink-500'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <ShieldAlert className={`w-8 h-8 ${emergencyStop.active ? 'text-pink-400' : 'text-yellow-400'}`} />
                <div>
                  <h2 className="text-2xl font-black">Website Emergency Stop</h2>
                  <p className="text-xs text-slate-400">
                    Current Status:{' '}
                    <span className={emergencyStop.active ? 'text-pink-400 font-bold' : 'text-emerald-400 font-bold'}>
                      {emergencyStop.active ? 'STOPPED (Customers see maintenance screen)' : 'ONLINE (Live for customers)'}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Message shown to customers when stopped
                </label>
                <textarea
                  rows={3}
                  value={emMessage}
                  onChange={(e) => setEmMessage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-pink-500"
                />
              </div>

              {!emergencyStop.active ? (
                !confirmEmergency ? (
                  <button
                    onClick={() => setConfirmEmergency(true)}
                    className="w-full py-3.5 rounded-2xl bg-pink-600 hover:bg-pink-500 text-white font-poppins font-black text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Power className="w-4 h-4" />
                    ACTIVATE ONE-TIME EMERGENCY STOP
                  </button>
                ) : (
                  <div className="bg-slate-950 border border-pink-500 rounded-2xl p-4 space-y-3 text-center">
                    <p className="text-xs text-pink-300 font-bold">
                      Confirm: This will immediately pause all customer pages!
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setEmergencyStop(true, emMessage)
                          setConfirmEmergency(false)
                          showToast('Emergency Stop ACTIVATED!')
                        }}
                        className="flex-1 py-2.5 rounded-xl bg-pink-600 text-white font-bold text-xs"
                      >
                        Yes, Stop Website Now
                      </button>
                      <button
                        onClick={() => setConfirmEmergency(false)}
                        className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )
              ) : (
                <button
                  onClick={() => {
                    setEmergencyStop(false, emMessage)
                    showToast('Website is LIVE again!')
                  }}
                  className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-poppins font-black text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  RESUME WEBSITE (GO BACK ONLINE)
                </button>
              )}
            </div>
          </div>
        )}

        {/* ═══ TAB 5: SECURITY & BACKUP ═══ */}
        {activeTab === 'security' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <form
              onSubmit={handleChangePassword}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4"
            >
              <h3 className="font-poppins font-bold text-lg text-yellow-400 flex items-center gap-2">
                <KeyRound className="w-5 h-5" /> Change Admin Passcode
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="password"
                  value={currPass}
                  onChange={(e) => setCurrPass(e.target.value)}
                  placeholder="Current Passcode"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm outline-none"
                  required
                />
                <input
                  type="password"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="New Passcode (min 6 chars)"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm outline-none"
                  required
                />
              </div>
              {passMsg && <p className="text-xs text-sky-400 font-bold">{passMsg}</p>}
              <button type="submit" className="btn-primary text-xs py-2.5 px-5">
                Update Passcode
              </button>
            </form>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="font-poppins font-bold text-lg text-sky-400">Backup &amp; Restore</h3>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    const blob = new Blob([exportStateJson()], { type: 'application/json' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = `mfc-backup-${new Date().toISOString().slice(0, 10)}.json`
                    a.click()
                    URL.revokeObjectURL(url)
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-yellow-400" /> Export Backup JSON
                </button>

                <button
                  onClick={() => importRef.current?.click()}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-2"
                >
                  <Upload className="w-4 h-4 text-sky-400" /> Import Backup JSON
                </button>
                <input
                  ref={importRef}
                  type="file"
                  accept="application/json"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    const reader = new FileReader()
                    reader.onload = () => {
                      const ok = importStateJson(String(reader.result || ''))
                      showToast(ok ? 'Backup restored!' : 'Invalid backup file')
                    }
                    reader.readAsText(file)
                  }}
                />

                <button
                  onClick={() => {
                    if (window.confirm('Reset all menu, banners, and gallery changes to defaults?')) {
                      resetToDefaults()
                      showToast('Reset to defaults!')
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-pink-500/15 border border-pink-500/40 text-pink-300 text-xs font-bold flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Reset to Defaults
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default Admin
