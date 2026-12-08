import { useState, useMemo, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import FoodCard from '../components/FoodCard'
import WhatsAppButton from '../components/WhatsAppButton'
import { useStore } from '../context/StoreContext'
import type { MenuItem } from '../data/menu'

const VegFilter = {
  all: 'All Dishes',
  veg: 'Pure Veg',
  nonveg: 'Non-Veg',
  egg: 'Egg',
} as const

type VegFilterKey = keyof typeof VegFilter

const Menu = () => {
  const { menuCategories } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') ?? 'all')
  const [vegFilter, setVegFilter] = useState<VegFilterKey>('all')
  const [popularOnly, setPopularOnly] = useState(false)

  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setActiveCategory(cat)
  }, [searchParams])

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id)
    setSearchQuery('')
    if (id === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: id })
    }
  }

  const filteredItems = useMemo<MenuItem[]>(() => {
    const allItems = menuCategories.flatMap((c) => c.items)
    let items: MenuItem[]

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      items = allItems.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
    } else if (activeCategory === 'all') {
      items = allItems
    } else {
      items = menuCategories.find((c) => c.id === activeCategory)?.items ?? []
    }

    if (vegFilter !== 'all') {
      items = items.filter((item) => item.veg === vegFilter)
    }

    if (popularOnly) {
      items = items.filter((item) => item.popular)
    }

    return items
  }, [menuCategories, searchQuery, activeCategory, vegFilter, popularOnly])

  const categoryTabs = [{ id: 'all', name: 'All Items', icon: '🍽️' }, ...menuCategories.map((c) => ({ id: c.id, name: c.name, icon: c.icon }))]

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Triple-Color Themed Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-16 relative overflow-hidden border-b border-slate-800">
        <div className="absolute top-0 left-10 w-72 h-72 bg-yellow-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-1.5 mb-2.5">
              <span className="w-4 h-1 rounded-full bg-yellow-400" />
              <span className="w-4 h-1 rounded-full bg-pink-500" />
              <span className="w-4 h-1 rounded-full bg-sky-400" />
            </div>
            <span className="text-xs font-poppins font-bold text-yellow-400 tracking-widest uppercase mb-2 block">
              Official Food Court Menu
            </span>
            <h1 className="text-3xl sm:text-5xl font-black mb-4">
              <span className="text-yellow-400">M</span>
              <span className="text-pink-500">F</span>
              <span className="text-sky-400">C</span> Menu
            </h1>
            <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
              Browse our complete food court menu — from biryanis & starters to fresh bakery & confections.
              Tap any item to enquire directly on WhatsApp.
            </p>
          </motion.div>

          {/* Search bar */}
          <motion.div
            className="mt-8 max-w-lg mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  if (e.target.value) setActiveCategory('all')
                }}
                placeholder="Search biryani, chicken 65, cake, sweets..."
                className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-slate-900 border border-slate-700 text-white font-poppins text-sm shadow-xl focus:outline-none focus:ring-2 focus:ring-pink-500 placeholder-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sticky Filters row */}
      <div className="sticky top-16 sm:top-20 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-3 overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-1 border border-slate-200 rounded-xl p-1 flex-shrink-0 bg-slate-50">
              {(Object.entries(VegFilter) as [VegFilterKey, string][]).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setVegFilter(key)}
                  className={`text-xs font-poppins font-bold px-3 py-1.5 rounded-lg transition-all ${
                    vegFilter === key
                      ? 'bg-pink-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setPopularOnly(!popularOnly)}
              className={`flex items-center gap-1.5 text-xs font-poppins font-bold px-3.5 py-2 rounded-xl border transition-all flex-shrink-0 ${
                popularOnly
                  ? 'bg-yellow-400 text-slate-950 border-yellow-400 shadow-sm'
                  : 'border-slate-200 text-slate-600 hover:border-pink-400 hover:text-pink-600 bg-white'
              }`}
            >
              ⭐ Most Popular
            </button>

            <div className="ml-auto flex-shrink-0 text-xs text-slate-500 font-poppins font-medium">
              {filteredItems.length} items
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar category nav — desktop */}
          <aside className="hidden lg:block w-60 flex-shrink-0">
            <div className="sticky top-36 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-3.5 bg-slate-950 text-white flex items-center justify-between">
                <span className="text-xs font-poppins font-bold uppercase tracking-wider text-yellow-400">
                  Categories
                </span>
                <span className="text-[10px] text-slate-400 font-mono">12 Sections</span>
              </div>
              <div className="p-2 max-h-[70vh] overflow-y-auto space-y-0.5">
                {categoryTabs.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-poppins font-bold transition-all flex items-center gap-2.5 ${
                      activeCategory === cat.id
                        ? 'bg-slate-900 text-yellow-300 border border-pink-500/50 shadow-sm'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="text-base flex-shrink-0">{cat.icon}</span>
                    <span className="truncate">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Mobile category chips */}
          <div className="lg:hidden -mx-4 sm:-mx-6 mb-2">
            <div className="flex gap-2 px-4 sm:px-6 overflow-x-auto pb-2 scrollbar-hide">
              {categoryTabs.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-poppins font-bold flex-shrink-0 border transition-all ${
                    activeCategory === cat.id
                      ? 'bg-slate-900 text-yellow-300 border-pink-500 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Main menu content */}
          <div className="flex-1 min-w-0">
            {searchQuery ? (
              <div>
                <p className="text-sm text-slate-600 font-poppins mb-5">
                  {filteredItems.length > 0
                    ? `${filteredItems.length} result${filteredItems.length !== 1 ? 's' : ''} for "${searchQuery}"`
                    : `No results for "${searchQuery}"`}
                </p>
                {filteredItems.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
                    <div className="text-5xl mb-4">🍽️</div>
                    <h3 className="font-poppins font-bold text-slate-800 mb-2">No matching items</h3>
                    <p className="text-slate-500 text-sm mb-6">Ask about custom orders or dish availability directly on WhatsApp.</p>
                    <WhatsAppButton
                      itemName={searchQuery}
                      label={`Ask about "${searchQuery}" on WhatsApp`}
                      className="text-sm"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredItems.map((item, i) => (
                      <FoodCard key={item.id} item={item} index={i} />
                    ))}
                  </div>
                )}
              </div>
            ) : activeCategory === 'all' ? (
              <div className="space-y-12">
                {menuCategories.map((cat) => {
                  const items = vegFilter !== 'all'
                    ? cat.items.filter((i) => i.veg === vegFilter)
                    : popularOnly
                    ? cat.items.filter((i) => i.popular)
                    : cat.items

                  if (items.length === 0) return null

                  return (
                    <div key={cat.id} id={cat.id}>
                      <div className="flex items-center gap-3 mb-5">
                        <span className="text-2xl">{cat.icon}</span>
                        <h2 className="font-poppins font-black text-xl text-slate-900 dark:text-white">{cat.name}</h2>
                        <div className="flex-1 h-0.5 bg-gradient-to-r from-yellow-400 via-pink-500 to-sky-400" />
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                        {items.map((item, i) => (
                          <FoodCard key={item.id} item={item} index={i} />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div>
                {(() => {
                  const cat = menuCategories.find((c) => c.id === activeCategory)
                  if (!cat) return null
                  const items = vegFilter !== 'all'
                    ? cat.items.filter((i) => i.veg === vegFilter)
                    : popularOnly
                    ? cat.items.filter((i) => i.popular)
                    : cat.items
                  return (
                    <div>
                      <h2 className="font-poppins font-black text-xl text-slate-900 mb-5 flex items-center gap-2">
                        <span>{cat.icon}</span> {cat.name}
                        <span className="ml-2 text-xs text-slate-400 font-normal">({items.length} items)</span>
                      </h2>
                      {items.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 dark:border-slate-700">
                          <div className="text-5xl mb-4">{cat.icon}</div>
                          <p className="text-slate-500 dark:text-slate-400">No items match your selected filter.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                          {items.map((item, i) => (
                            <FoodCard key={item.id} item={item} index={i} />
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* WhatsApp banner */}
      <div className="bg-slate-950 text-white py-12 border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-1.5 mb-2.5">
            <span className="w-3 h-1 rounded-full bg-yellow-400" />
            <span className="w-3 h-1 rounded-full bg-pink-500" />
            <span className="w-3 h-1 rounded-full bg-sky-400" />
          </div>
          <h3 className="font-poppins font-black text-2xl mb-2">Looking for a specific dish or custom cake?</h3>
          <p className="text-slate-400 text-sm mb-6">Ask us directly on WhatsApp — check current availability, today's specials, or book celebration cakes.</p>
          <WhatsAppButton
            label="Chat with MFC on WhatsApp"
            className="text-sm font-bold rounded-full px-7 py-3"
          />
        </div>
      </div>
    </main>
  )
}

export default Menu

