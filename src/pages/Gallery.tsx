import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { useStore } from '../context/StoreContext'
import { galleryCategories } from '../data/gallery'
import type { GalleryImage } from '../data/gallery'

const Gallery = () => {
  const { gallery } = useStore()
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null)

  const filtered = useMemo(
    () => activeFilter === 'all' ? gallery : gallery.filter((img) => img.category === activeFilter),
    [gallery, activeFilter]
  )

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* 3-Color Themed Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-16 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-10 w-72 h-72 bg-sky-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />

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
              Official Media & Atmosphere
            </span>
            <h1 className="text-3xl sm:text-5xl font-black mb-4">
              Inside <span className="text-yellow-400">M</span><span className="text-pink-500">F</span><span className="text-sky-400">C</span>
            </h1>
            <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
              A visual tour through our bakery counters, food court dishes, and restaurant dining spaces.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="bg-white border-b border-slate-200 shadow-sm sticky top-16 sm:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-3 overflow-x-auto scrollbar-hide">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-poppins font-bold transition-all border ${
                  activeFilter === cat.id
                    ? 'bg-slate-900 text-yellow-400 border-pink-500 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:border-pink-400 hover:text-slate-900 bg-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="columns-2 sm:columns-3 lg:columns-4 gap-3.5 space-y-3.5"
          >
            {filtered.map((img, i) => (
              <ScrollReveal key={img.id} delay={i * 0.04} className="break-inside-avoid">
                <motion.div
                  className="relative group rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700"
                  onClick={() => setLightboxImage(img)}
                  whileHover={{ scale: 1.015 }}
                  transition={{ duration: 0.2 }}
                >
                  <img
                    src={img.thumb}
                    alt={img.alt}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/45 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
                  </div>
                  {img.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/90 to-transparent p-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-xs font-poppins font-medium line-clamp-2">{img.caption}</p>
                    </div>
                  )}
                  <div className="absolute top-2.5 left-2.5 bg-slate-900/75 backdrop-blur-md text-yellow-300 border border-pink-500/40 text-[10px] font-poppins font-bold px-2 py-0.5 rounded-full capitalize">
                    {img.category}
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="text-5xl mb-4">📷</div>
            <p className="text-slate-500 dark:text-slate-400">No photos found in this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full max-h-[90vh]"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightboxImage.url}
                alt={lightboxImage.alt}
                className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border border-slate-800"
              />
              {lightboxImage.caption && (
                <div className="mt-3.5 text-center">
                  <p className="text-slate-200 text-sm font-poppins font-medium">{lightboxImage.caption}</p>
                </div>
              )}
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute -top-3 -right-3 w-10 h-10 bg-slate-800 hover:bg-pink-500 text-white rounded-full flex items-center justify-center transition-colors shadow-2xl border border-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default Gallery

