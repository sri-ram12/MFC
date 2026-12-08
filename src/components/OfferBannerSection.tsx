import { useState } from 'react'
import { ChevronLeft, ChevronRight, Phone, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore, type OfferBanner, type BannerAccent } from '../context/StoreContext'
import { business } from '../data/business'

const ACCENT_MAP: Record<
  BannerAccent,
  {
    bandColor: string
    badgeBg: string
    badgeText: string
    ringColor: string
    scriptColor: string
  }
> = {
  yellow: {
    bandColor: '#FACC15',
    badgeBg: '#FACC15',
    badgeText: '#0F172A',
    ringColor: 'rgba(250,204,21,0.75)',
    scriptColor: '#EAB308',
  },
  pink: {
    bandColor: '#EC4899',
    badgeBg: '#EC4899',
    badgeText: '#FFFFFF',
    ringColor: 'rgba(236,72,153,0.75)',
    scriptColor: '#EC4899',
  },
  blue: {
    bandColor: '#38BDF8',
    badgeBg: '#38BDF8',
    badgeText: '#0F172A',
    ringColor: 'rgba(56,189,248,0.75)',
    scriptColor: '#0284C7',
  },
}

/**
 * Diagonal geometric MFC Offer Banner Card
 * Inspired by classic food promotional flyers, strictly styled in MFC's
 * Yellow (#FACC15), Pink (#EC4899), Sky Blue (#38BDF8), Slate-950, & White theme.
 */
export const OfferBannerCard = ({ banner }: { banner: OfferBanner }) => {
  const accent = ACCENT_MAP[banner.accentColor] ?? ACCENT_MAP.yellow
  const waMessage = `Hello MFC! I saw your offer "${banner.title} - ${banner.subtitle}" (${banner.offerTag}). Please share details!`
  const waUrl = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(waMessage)}`

  return (
    <div className="relative w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white select-none aspect-[4/5] flex flex-col justify-between">
      {/* ── Background Layer 1: Subtle light patterned top ── */}
      <div
        className="absolute inset-0 bg-white"
        style={{
          backgroundImage:
            'radial-gradient(rgba(15,23,42,0.045) 1.5px, transparent 1.5px), radial-gradient(rgba(236,72,153,0.05) 1.5px, transparent 1.5px)',
          backgroundSize: '26px 26px',
          backgroundPosition: '0 0, 13px 13px',
        }}
      />

      {/* ── Background Layer 2: Vibrant MFC Accent Diagonal Band ── */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${accent.bandColor} 0%, ${accent.bandColor} 100%)`,
          clipPath: 'polygon(0 58%, 100% 24%, 100% 100%, 0% 100%)',
        }}
      />

      {/* ── Background Layer 3: Deep Black/Slate Diagonal Corner (bottom-left) ── */}
      <div
        className="absolute inset-0 bg-slate-950"
        style={{
          clipPath: 'polygon(0 52%, 58% 100%, 0% 100%)',
        }}
      />

      {/* Decorative translucent geometric circles */}
      <div
        className="absolute right-6 top-[32%] w-20 h-20 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.28)' }}
      />
      <div
        className="absolute left-12 bottom-[24%] w-16 h-16 rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.2)' }}
      />

      {/* ── TOP HEADER: Brand badge + Offer Tag + Title ── */}
      <div className="relative z-10 px-5 pt-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          {/* MFC Brand Pill */}
          <div className="inline-flex items-center gap-1.5 bg-slate-950 px-3 py-1 rounded-full shadow-sm">
            <span className="font-poppins font-black text-xs tracking-wider">
              <span style={{ color: '#FACC15' }}>M</span>
              <span style={{ color: '#EC4899' }}>F</span>
              <span style={{ color: '#38BDF8' }}>C</span>
            </span>
            <span className="text-[10px] font-poppins font-bold text-slate-300 uppercase tracking-wider">
              Live Update
            </span>
          </div>

          {/* Offer Tag */}
          {banner.offerTag && (
            <span
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-poppins font-black uppercase tracking-wide shadow-md"
              style={{ backgroundColor: accent.badgeBg, color: accent.badgeText }}
            >
              <Sparkles className="w-3 h-3" />
              {banner.offerTag}
            </span>
          )}
        </div>

        {/* Bold Headline + Expressive Subtitle */}
        <div className="text-center mt-1">
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
            {banner.title}
          </h3>
          {banner.subtitle && (
            <p
              className="text-xl sm:text-2xl font-bold italic mt-1 leading-tight"
              style={{ color: accent.scriptColor, fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {banner.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* ── CENTERPIECE: Circular Dish Photo with Dual Ring ── */}
      <div className="relative z-10 flex items-center justify-center my-auto px-6">
        <div
          className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1.5 bg-slate-950 shadow-2xl"
          style={{
            boxShadow: `0 18px 40px rgba(15,23,42,0.45), 0 0 0 3px rgba(255,255,255,0.85)`,
          }}
        >
          <img
            src={banner.imageUrl || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=85'}
            alt={`${banner.title} - ${banner.subtitle}`}
            className="w-full h-full object-cover rounded-full"
          />
          {/* Subtle outer ring */}
          <div
            className="absolute -inset-2.5 rounded-full border-2 pointer-events-none"
            style={{ borderColor: accent.ringColor }}
          />
        </div>
      </div>

      {/* ── BOTTOM BAR: Description + Stacked Call/Location Pills + CTA ── */}
      <div className="relative z-10 px-4 pb-4 space-y-2.5">
        {banner.description && (
          <div className="bg-slate-950/85 backdrop-blur-sm text-white text-[11px] sm:text-xs font-medium px-3 py-1.5 rounded-xl text-center line-clamp-2 border border-white/10">
            {banner.description}
          </div>
        )}

        <div className="flex items-end justify-between gap-2">
          {/* Left stacked pills matching reference flyer */}
          <div className="space-y-1">
            <a
              href={`tel:${business.phone.primaryRaw}`}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-poppins font-extrabold shadow-md hover:opacity-90 transition-opacity"
              style={{ backgroundColor: accent.badgeBg, color: accent.badgeText }}
            >
              <Phone className="w-3 h-3" />
              Call Now - {business.phone.primary}
            </a>
            <div className="block">
              <span className="inline-block bg-slate-900/90 text-slate-200 px-3 py-1 rounded-full text-[10px] font-poppins font-semibold border border-white/15">
                Thagarapuvalasa, Visakhapatnam
              </span>
            </div>
          </div>

          {/* Right WhatsApp Order CTA */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-slate-950 text-white hover:bg-slate-900 border border-white/25 px-3.5 py-2 rounded-xl text-[11px] font-poppins font-bold shadow-lg transition-transform hover:scale-105"
          >
            Order Now →
          </a>
        </div>
      </div>
    </div>
  )
}

const OfferBannerSection = () => {
  const { banners } = useStore()
  const activeBanners = banners.filter((b) => b.active)
  const [currentIdx, setCurrentIdx] = useState(0)

  if (activeBanners.length === 0) return null

  const safeIdx = currentIdx >= activeBanners.length ? 0 : currentIdx
  const next = () => setCurrentIdx((i) => (i + 1) % activeBanners.length)
  const prev = () => setCurrentIdx((i) => (i - 1 + activeBanners.length) % activeBanners.length)

  return (
    <section className="py-16 bg-slate-950 relative overflow-hidden border-t border-b border-slate-800">
      {/* Subtle tri-color ambient glow */}
      <div
        className="absolute top-0 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FACC15 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-1.5 mb-2">
            <span className="w-4 h-1.5 rounded-full bg-yellow-400" />
            <span className="w-4 h-1.5 rounded-full bg-pink-500" />
            <span className="w-4 h-1.5 rounded-full bg-sky-400" />
          </div>
          <span className="text-xs font-poppins font-bold text-yellow-400 tracking-widest uppercase">
            Today at MFC
          </span>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-black text-white">
            Special Offers &amp; <span className="text-gradient-pink-blue">Live Updates</span>
          </h2>
        </div>

        {/* Desktop: show up to 3 banners side-by-side; Mobile: interactive carousel */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {activeBanners.map((banner) => (
            <OfferBannerCard key={banner.id} banner={banner} />
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBanners[safeIdx].id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.25 }}
            >
              <OfferBannerCard banner={activeBanners[safeIdx]} />
            </motion.div>
          </AnimatePresence>

          {activeBanners.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-5">
              <button
                onClick={prev}
                aria-label="Previous offer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-700 text-white flex items-center justify-center hover:border-pink-500"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5">
                {activeBanners.map((b, i) => (
                  <button
                    key={b.id}
                    onClick={() => setCurrentIdx(i)}
                    aria-label={`Offer ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === safeIdx ? 'w-6 bg-pink-500' : 'w-2 bg-slate-700'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Next offer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-700 text-white flex items-center justify-center hover:border-pink-500"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default OfferBannerSection
