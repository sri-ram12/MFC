import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, Phone, ChevronRight, Star, Users, Clock, Award, ArrowRight, MessageCircle } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import AnimatedLogo from '../components/AnimatedLogo'
import WhatsAppButton from '../components/WhatsAppButton'
import FoodCard from '../components/FoodCard'
import FlyingBakeryBackground from '../components/FlyingBakeryBackground'
import { business } from '../data/business'
import { categories } from '../data/categories'
import { getPopularItems } from '../data/menu'
import { galleryImages } from '../data/gallery'

// ─── Hero Section ─────────────────────────────────────────────
const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">

    {/* ── Bakery background — clearly visible, balanced cinematic fade ── */}
    <div className="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1800&q=90"
        alt="MFC bakery fresh pastries and cakes"
        className="w-full h-full object-cover object-center"
        style={{ objectPosition: 'center 40%' }}
      />
      {/* Centered cinematic vignette overlay so central logo & text pop brightly while bakery stays visible */}
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.92) 55%, rgba(15,23,42,0.98) 100%)' }} />
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.9) 0%, transparent 40%)' }} />
    </div>

    {/* Dynamic Flying / Floating Cakes and Bakery Treats in 3D Motion */}
    <FlyingBakeryBackground />

    {/* Tri-color ambient glows centered around the logo */}
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, rgba(250,204,21,0.2) 50%, transparent 70%)' }} />
    <div className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.25) 0%, transparent 70%)' }} />

    {/* ── CONTENT: Centered Hero with Logo as the Supreme Center of Attraction ── */}
    <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-14 sm:pb-20 text-center flex flex-col items-center">

      {/* RATING PILL AT TOP */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="inline-flex items-center gap-2.5 bg-slate-900/90 border border-pink-500/50 text-white rounded-full px-4 py-1.5 text-xs sm:text-sm font-poppins font-medium mb-6 backdrop-blur-md shadow-xl"
        style={{ boxShadow: '0 0 25px rgba(236,72,153,0.3)' }}
      >
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FACC15', boxShadow: '0 0 6px #FACC15' }} />
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#EC4899', boxShadow: '0 0 6px #EC4899' }} />
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 6px #38BDF8' }} />
        </span>
        <Star className="w-3.5 h-3.5" style={{ fill: '#FACC15', color: '#FACC15' }} />
        <span>4.0 ★ · 3,899 Reviews · Food Court &amp; Bakery</span>
      </motion.div>

      {/* ── THE SUPREME CENTER OF ATTRACTION: KINETIC ANIMATED LOGO ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.2 }}
        className="my-3 sm:my-5 flex justify-center items-center"
      >
        <AnimatedLogo variant="full" size={typeof window !== 'undefined' && window.innerWidth < 640 ? 190 : 250} animate={true} colorScheme="light" />
      </motion.div>

      {/* HEADLINE */}
      <motion.h1
        className="text-3xl sm:text-5xl font-black text-white leading-tight mt-4 mb-3 max-w-3xl"
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.6 }}
      >
        The Authentic Multi-Cuisine Dining &amp;{' '}
        <span className="text-gradient-brand">Bakery Experience</span>
      </motion.h1>

      {/* DESCRIPTION */}
      <motion.p
        className="text-slate-300 text-sm sm:text-lg leading-relaxed mb-7 max-w-2xl mx-auto"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.6 }}
      >
        Biryanis, starters, Indo-Chinese, North Indian, Pizza, Burgers —
        plus our legendary live bakery and traditional sweets counter since 1996.
      </motion.p>

      {/* CTA BUTTONS */}
      <motion.div
        className="flex flex-wrap items-center justify-center gap-3.5 mb-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.5 }}
      >
        <Link to="/menu" className="btn-primary text-base px-8 py-3.5">
          <span>Explore Menu</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <WhatsAppButton label="WhatsApp Enquiry" className="text-base px-8 py-3.5" />
      </motion.div>

      {/* STATS ROW */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.5 }}
      >
        {[
          { icon: Star,  label: '4.0 Rating',    sub: '3,899 Reviews',    color: '#FACC15', glow: 'rgba(250,204,21,0.35)' },
          { icon: Users, label: 'Family Dining', sub: 'Two-Floor Seating', color: '#EC4899', glow: 'rgba(236,72,153,0.35)' },
          { icon: Clock, label: 'Open Daily',    sub: 'Closes 10:30 PM',  color: '#38BDF8', glow: 'rgba(56,189,248,0.35)' },
          { icon: Award, label: 'Est. 1996',     sub: '30+ Years Legacy', color: '#FFFFFF', glow: 'rgba(255,255,255,0.15)' },
        ].map(({ icon: Icon, label, sub, color, glow }) => (
          <div key={label} className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-3 sm:p-4 border border-slate-800 transition-transform hover:-translate-y-1"
            style={{ boxShadow: `0 0 16px ${glow}` }}>
            <Icon className="w-5 h-5 mx-auto mb-1.5" style={{ color }} />
            <div className="text-xs sm:text-sm font-poppins font-bold text-white leading-tight">{label}</div>
            <div className="text-[10px] sm:text-xs text-slate-400 mt-0.5">{sub}</div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
)

// ─── Brand Introduction ─────────────────────────────────────
const BrandIntroSection = () => (
  <section className="py-20 bg-white relative overflow-hidden">
    {/* Subtle tri-color edge glow */}
    <div className="absolute top-0 left-0 right-0 h-1 section-accent-strip" />
    <div className="absolute bottom-0 left-0 right-0 h-1 section-accent-strip" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <ScrollReveal direction="right">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-4 h-1 rounded-full" style={{ backgroundColor: '#FACC15', boxShadow: '0 0 8px rgba(250,204,21,0.8)' }} />
              <span className="w-4 h-1 rounded-full" style={{ backgroundColor: '#EC4899', boxShadow: '0 0 8px rgba(236,72,153,0.8)' }} />
              <span className="w-4 h-1 rounded-full" style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 8px rgba(56,189,248,0.8)' }} />
              <span className="text-xs font-poppins font-bold text-slate-500 tracking-widest uppercase">Brand Heritage</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-5 leading-tight section-title-line">
              More Than a Meal —<br />
              <span className="text-gradient-pink-blue">A 30-Year Family Tradition</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-5">
              MFC Manikanta Food Court began as a humble sweet shop at the Thagarapuvalasa circle in December 1996.
              Over three decades, it grew into the most-loved food destination in the region —
              featuring a vibrant bakery and sweets counter on the ground floor
              and a full multi-cuisine restaurant upstairs.
            </p>
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              Our signature triple-color emblem —{' '}
              <span className="font-bold" style={{ color: '#EAB308' }}>Yellow</span>,{' '}
              <span className="font-bold" style={{ color: '#EC4899' }}>Pink</span>, and{' '}
              <span className="font-bold" style={{ color: '#38BDF8' }}>Sky Blue</span>{' '}
              — represents warmth, celebration, and freshness.
            </p>

            {/* Triple-Color stat cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-yellow-50 rounded-2xl p-4 border-2 border-yellow-300"
                style={{ boxShadow: '0 4px 16px rgba(250,204,21,0.15)' }}>
                <div className="font-poppins font-black text-2xl" style={{ color: '#EAB308' }}>1996</div>
                <div className="text-xs text-slate-500 mt-1 font-medium">Established in Thagarapuvalasa</div>
              </div>
              <div className="bg-pink-50 rounded-2xl p-4 border-2 border-pink-300"
                style={{ boxShadow: '0 4px 16px rgba(236,72,153,0.15)' }}>
                <div className="font-poppins font-black text-2xl" style={{ color: '#EC4899' }}>4.0 ★</div>
                <div className="text-xs text-slate-500 mt-1 font-medium">Google Maps Rating</div>
              </div>
              <div className="bg-sky-50 rounded-2xl p-4 border-2 border-sky-300"
                style={{ boxShadow: '0 4px 16px rgba(56,189,248,0.15)' }}>
                <div className="font-poppins font-black text-2xl" style={{ color: '#0EA5E9' }}>3,899+</div>
                <div className="text-xs text-slate-500 mt-1 font-medium">Customer Reviews</div>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border-2 border-slate-200">
                <div className="font-poppins font-black text-2xl text-slate-800">2 Floors</div>
                <div className="text-xs text-slate-500 mt-1 font-medium">Bakery &amp; Family Dining</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/about" className="btn-primary">
                Our Story <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href={business.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-poppins font-bold transition-colors"
                style={{ color: '#EC4899' }}
                onMouseOver={e => (e.currentTarget.style.color = '#38BDF8')}
                onMouseOut={e => (e.currentTarget.style.color = '#EC4899')}
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Image collage */}
        <ScrollReveal direction="left">
          <div className="relative">
            <div className="grid grid-cols-2 gap-3.5">
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" alt="MFC restaurant interior"
                className="rounded-2xl w-full h-52 object-cover shadow-md border border-slate-200" />
              <img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80" alt="MFC signature biryani"
                className="rounded-2xl w-full h-52 object-cover shadow-md mt-6 border border-slate-200" />
              <img src="https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&q=80" alt="MFC bakery and cakes"
                className="rounded-2xl w-full h-52 object-cover shadow-md -mt-6 border border-slate-200" />
              <img src="https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=80" alt="Traditional Indian sweets"
                className="rounded-2xl w-full h-52 object-cover shadow-md border border-slate-200" />
            </div>
            {/* Badge without fixed negative position to prevent horizontal overflow */}
            <div className="mt-4 sm:absolute sm:-bottom-5 sm:-left-5 bg-slate-950 text-white rounded-2xl p-4 shadow-2xl flex items-center gap-3"
              style={{ border: '2px solid #EC4899', boxShadow: '0 0 24px rgba(236,72,153,0.4)' }}>
              <div className="text-3xl font-black font-poppins leading-none" style={{ color: '#FACC15', textShadow: '0 0 12px rgba(250,204,21,0.6)' }}>30+</div>
              <div>
                <div className="text-xs font-bold text-white uppercase tracking-wider">Years Of Taste</div>
                <div className="text-[11px]" style={{ color: '#38BDF8' }}>Thagarapuvalasa</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
)

// ─── Food Categories ─────────────────────────────────────────
const CategoriesSection = () => (
  <section className="py-20 bg-slate-950 relative overflow-hidden">
    {/* Vivid tri-color ambient lights */}
    <div className="absolute top-0 left-0 right-0 h-1 section-accent-strip" />
    <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.15) 0%, transparent 70%)' }} />
    <div className="absolute top-20 right-10 w-72 h-72 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)' }} />
    <div className="absolute bottom-10 left-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)' }} />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-1.5 mb-2">
            <span className="w-5 h-1.5 rounded-full" style={{ backgroundColor: '#FACC15', boxShadow: '0 0 8px rgba(250,204,21,0.8)' }} />
            <span className="w-5 h-1.5 rounded-full" style={{ backgroundColor: '#EC4899', boxShadow: '0 0 8px rgba(236,72,153,0.8)' }} />
            <span className="w-5 h-1.5 rounded-full" style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 8px rgba(56,189,248,0.8)' }} />
          </div>
          <span className="text-xs font-poppins font-bold tracking-widest uppercase" style={{ color: '#EC4899' }}>What We Serve</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white section-title-line center">
            Explore Food Court Categories
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto text-base">
            From sizzling street-style starters to celebration cakes — the full MFC experience.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {categories.map((cat, i) => (
          <ScrollReveal key={cat.id} delay={i * 0.05}>
            <Link to={`/menu?category=${cat.id}`}>
              <div className="group bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer card-hover border border-slate-700">
                <div className="img-zoom-wrap relative h-36 sm:h-40 overflow-hidden">
                  <img src={cat.imageUrl} alt={cat.imageAlt} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                  <span className="absolute top-3 right-3 text-2xl">{cat.emoji}</span>
                  {cat.badge && (
                    <span className="absolute top-3 left-3 text-slate-950 text-[9.5px] font-poppins font-extrabold px-2.5 py-0.5 rounded-full shadow-md"
                      style={{ backgroundColor: cat.color }}>
                      {cat.badge}
                    </span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="font-poppins font-bold text-white text-sm sm:text-base leading-tight">{cat.name}</h3>
                  </div>
                </div>
                <div className="p-3.5">
                  <p className="text-slate-400 text-xs leading-snug line-clamp-2">{cat.description}</p>
                  <div className="mt-2.5 text-xs font-poppins font-bold flex items-center gap-1 group-hover:gap-2 transition-all"
                    style={{ color: '#EC4899' }}>
                    View Items <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 h-1 section-accent-strip" />
  </section>
)

// ─── Popular Items Showcase ──────────────────────────────────
const PopularSection = () => {
  const popularItems = getPopularItems().slice(0, 6)
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#FACC15', boxShadow: '0 0 6px rgba(250,204,21,0.7)' }} />
                <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#EC4899', boxShadow: '0 0 6px rgba(236,72,153,0.7)' }} />
                <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 6px rgba(56,189,248,0.7)' }} />
                <span className="text-xs font-poppins font-bold text-slate-500 tracking-widest uppercase">Customer Favourites</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 section-title-line">
                MFC Signature Dishes
              </h2>
            </div>
            <Link to="/menu"
              className="flex items-center gap-2 text-sm font-poppins font-bold transition-colors"
              style={{ color: '#EC4899' }}
              onMouseOver={e => (e.currentTarget.style.color = '#38BDF8')}
              onMouseOut={e => (e.currentTarget.style.color = '#EC4899')}
            >
              Full Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {popularItems.map((item, i) => (
            <FoodCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Bakery & Sweets Showcase ────────────────────────────────
const BakerySection = () => (
  <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-black relative overflow-hidden text-white">
    <div className="absolute top-0 left-0 right-0 h-1 section-accent-strip" />
    <div className="absolute top-10 left-10 w-80 h-80 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.18) 0%, transparent 70%)' }} />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)' }} />
    <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)' }} />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Images */}
        <ScrollReveal direction="right">
          <div className="relative grid grid-cols-2 gap-3.5">
            {[
              { src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80', alt: 'Black Forest and Butterscotch Pastry' },
              { src: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&q=80', alt: 'Celebration cake' },
              { src: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=80', alt: 'Traditional sweets' },
              { src: 'https://images.unsplash.com/photo-1664300900349-4f5b79c56720?w=600&q=80', alt: 'Rasmalai dessert' },
            ].map(({ src, alt }, i) => (
              <div key={i} className={`img-zoom-wrap rounded-2xl overflow-hidden shadow-xl ${i === 1 ? 'mt-6' : i === 2 ? '-mt-6' : ''}`}
                style={{ border: '1px solid rgba(236,72,153,0.3)' }}>
                <img src={src} alt={alt} className="w-full h-40 object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Text */}
        <ScrollReveal direction="left">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#FACC15', boxShadow: '0 0 8px rgba(250,204,21,0.8)' }} />
              <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#EC4899', boxShadow: '0 0 8px rgba(236,72,153,0.8)' }} />
              <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 8px rgba(56,189,248,0.8)' }} />
              <span className="text-xs font-poppins font-bold tracking-widest uppercase" style={{ color: '#FACC15' }}>
                Bakery &amp; Sweets — Ground Floor
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-5 leading-tight">
              Every Sweet Celebration<br />
              <span className="text-gradient-pink-blue">Begins at MFC</span>
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              Our ground-floor Bakery &amp; Sweets counter started it all.
              From iconic Bobbatlu and Pootharekulu to custom celebration cakes,
              Black Forest Pastries, and fresh savory snacks —
              crafted with the authentic touch that defined MFC since 1996.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-7">
              {[
                { emoji: '🎂', name: 'Custom Cakes' },
                { emoji: '🍰', name: 'Pastries' },
                { emoji: '🍬', name: 'Bobbatlu & Sweets' },
                { emoji: '🥐', name: 'Bakery Snacks' },
                { emoji: '🍮', name: 'Rasmalai' },
                { emoji: '🌾', name: 'Pootharekulu' },
              ].map(({ emoji, name }) => (
                <div key={name} className="flex items-center gap-2 rounded-xl px-3 py-2"
                  style={{ backgroundColor: 'rgba(30,41,59,0.9)', border: '1px solid rgba(236,72,153,0.25)' }}>
                  <span className="text-lg">{emoji}</span>
                  <span className="text-xs sm:text-sm font-poppins font-medium text-slate-200">{name}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/menu?category=pastries-cakes" className="btn-primary">
                Explore Bakery <ArrowRight className="w-4 h-4" />
              </Link>
              <WhatsAppButton itemName="Custom Celebration Cake" label="Order a Cake" className="btn-outline" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
    <div className="absolute bottom-0 left-0 right-0 h-1 section-accent-strip" />
  </section>
)

// ─── Gallery Preview ─────────────────────────────────────────
const GalleryPreview = () => {
  const previewImages = galleryImages.slice(0, 6)

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#FACC15', boxShadow: '0 0 6px rgba(250,204,21,0.7)' }} />
                <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#EC4899', boxShadow: '0 0 6px rgba(236,72,153,0.7)' }} />
                <span className="w-3 h-1 rounded-full" style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 6px rgba(56,189,248,0.7)' }} />
                <span className="text-xs font-poppins font-bold text-slate-500 tracking-widest uppercase">Inside MFC</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 section-title-line">
                Restaurant &amp; Ambience
              </h2>
            </div>
            <Link to="/gallery"
              className="flex items-center gap-2 text-sm font-poppins font-bold transition-colors"
              style={{ color: '#EC4899' }}
              onMouseOver={e => (e.currentTarget.style.color = '#38BDF8')}
              onMouseOut={e => (e.currentTarget.style.color = '#EC4899')}
            >
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {previewImages.map((img, i) => (
            <ScrollReveal key={img.id} delay={i * 0.05}>
              <Link to="/gallery">
                <div className={`img-zoom-wrap rounded-2xl overflow-hidden border border-slate-200 ${
                  i === 0 ? 'col-span-2 row-span-2 h-56' : 'h-40'
                } shadow-sm hover:shadow-lg transition-shadow cursor-pointer`}
                  style={i === 0 ? { boxShadow: '0 0 20px rgba(236,72,153,0.1)' } : {}}>
                  <img src={img.thumb} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Review Highlights ───────────────────────────────────────
const ReviewsSection = () => (
  <section className="py-20 bg-white relative overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-1 section-accent-strip" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-1.5 mb-2">
            <span className="w-4 h-1.5 rounded-full" style={{ backgroundColor: '#FACC15', boxShadow: '0 0 8px rgba(250,204,21,0.8)' }} />
            <span className="w-4 h-1.5 rounded-full" style={{ backgroundColor: '#EC4899', boxShadow: '0 0 8px rgba(236,72,153,0.8)' }} />
            <span className="w-4 h-1.5 rounded-full" style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 8px rgba(56,189,248,0.8)' }} />
          </div>
          <span className="text-xs font-poppins font-bold text-slate-500 tracking-widest uppercase">Google Reviews Summary</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 section-title-line center">
            Loved by Visakhapatnam Families
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-5 h-5" style={{ fill: '#FACC15', color: '#FACC15' }} />
              ))}
              <Star className="w-5 h-5 fill-slate-200 text-slate-200" />
            </div>
            <span className="font-poppins font-bold text-slate-800 text-lg">4.0</span>
            <span className="text-slate-500 text-sm">· 3,899 verified reviews</span>
          </div>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {business.reviewHighlights.map((review, i) => (
          <ScrollReveal key={i} delay={i * 0.1}>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 relative hover:border-pink-400 transition-colors"
              style={{}}>
              <div className="text-4xl font-serif leading-none mb-3" style={{ color: '#EC4899' }}>"</div>
              <p className="text-slate-700 text-sm leading-relaxed italic mb-4">{review}</p>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5" style={{ fill: '#FACC15', color: '#FACC15' }} />
                  ))}
                </div>
                <span className="text-xs text-slate-400 font-poppins">Google Verified Review</span>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.25}>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {business.keyTopics.map(({ label, mentions }, i) => {
            const colors = ['#FACC15', '#EC4899', '#38BDF8']
            const c = colors[i % 3]
            return (
              <div key={label}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium border"
                style={{ backgroundColor: `${c}10`, borderColor: `${c}50`, color: '#1E293B' }}>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c }} />
                <span className="font-poppins font-bold text-slate-800">{label}</span>
                <span className="text-xs text-slate-500">{mentions} mentions on Maps</span>
              </div>
            )
          })}
        </div>
      </ScrollReveal>
    </div>
  </section>
)

// ─── WhatsApp Direct Customer Channel ────────────────────────
const WhatsAppSection = () => (
  <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden text-white">
    <div className="absolute top-0 left-0 right-0 h-1 section-accent-strip" />
    {/* Vivid blobs */}
    <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(250,204,21,0.2) 0%, transparent 70%)' }} />
    <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.25) 0%, transparent 70%)' }} />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none"
      style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.1) 0%, transparent 70%)' }} />

    <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <ScrollReveal>
        <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900/90 backdrop-blur-md rounded-full mb-6"
          style={{ border: '2px solid #EC4899', boxShadow: '0 0 24px rgba(236,72,153,0.5)' }}>
          <svg className="w-10 h-10" viewBox="0 0 24 24" fill="#EC4899">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
          Direct Customer WhatsApp Enquiry
        </h2>
        <p className="text-slate-300 text-base leading-relaxed mb-8 max-w-lg mx-auto">
          Ask about any dish, check live availability, enquire about custom celebration cakes or bulk orders — zero login, no signup required.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <WhatsAppButton label="Chat on WhatsApp" className="text-base py-3.5 px-8" />
          <a
            href={`tel:${business.phone.primaryRaw}`}
            className="flex items-center gap-2 text-sm font-poppins font-bold transition-colors"
            style={{ color: '#FACC15' }}
            onMouseOver={e => (e.currentTarget.style.color = '#FFFFFF')}
            onMouseOut={e => (e.currentTarget.style.color = '#FACC15')}
          >
            <MessageCircle className="w-4 h-4" />
            Or call {business.phone.primary}
          </a>
        </div>
        <p className="text-xs mt-6 font-medium" style={{ color: '#38BDF8' }}>
          Official communication channel · No customer account required · Instant direct response
        </p>
      </ScrollReveal>
    </div>
    <div className="absolute bottom-0 left-0 right-0 h-1 section-accent-strip" />
  </section>
)

// ─── Location & Contact Section ──────────────────────────────
const LocationSection = () => (
  <section id="contact" className="py-20 bg-slate-50 scroll-mt-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-1.5 mb-2">
            <span className="w-4 h-1.5 rounded-full" style={{ backgroundColor: '#FACC15', boxShadow: '0 0 8px rgba(250,204,21,0.8)' }} />
            <span className="w-4 h-1.5 rounded-full" style={{ backgroundColor: '#EC4899', boxShadow: '0 0 8px rgba(236,72,153,0.8)' }} />
            <span className="w-4 h-1.5 rounded-full" style={{ backgroundColor: '#38BDF8', boxShadow: '0 0 8px rgba(56,189,248,0.8)' }} />
          </div>
          <span className="text-xs font-poppins font-bold text-slate-500 tracking-widest uppercase">Visit Us</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-slate-900 section-title-line center">
            Find MFC in Thagarapuvalasa
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <ScrollReveal direction="right">
          <div className="space-y-4">
            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(250,204,21,0.1)', color: '#EAB308' }}>
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-poppins font-bold text-slate-900 text-sm mb-1">Address</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{business.address.full}</p>
                <a href={business.address.directionsUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2 text-xs font-poppins font-bold transition-colors"
                  style={{ color: '#EC4899' }}>
                  Get Directions <ChevronRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(236,72,153,0.1)', color: '#EC4899' }}>
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-poppins font-bold text-slate-900 text-sm mb-1">Hours</h3>
                <p className="text-slate-600 text-sm">Open Daily · Closes 10:30 PM</p>
                <p className="text-xs mt-1 font-medium" style={{ color: '#EC4899' }}>{business.hours.peakTimes}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'rgba(56,189,248,0.1)', color: '#38BDF8' }}>
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-poppins font-bold text-slate-900 text-sm mb-1">Phone Enquiries</h3>
                <p className="text-slate-600 text-sm font-semibold">{business.phone.primary}</p>
                <p className="text-xs text-slate-500 mt-0.5">Bakery: {business.phone.bakery}</p>
                <a href={`tel:${business.phone.primaryRaw}`}
                  className="inline-flex items-center gap-1.5 mt-2 text-xs font-poppins font-bold transition-colors"
                  style={{ color: '#EC4899' }}>
                  Call Now <ChevronRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* WhatsApp Callout */}
            <div className="rounded-2xl p-5 text-white shadow-md"
              style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)', border: '1.5px solid rgba(236,72,153,0.5)', boxShadow: '0 0 20px rgba(236,72,153,0.2)' }}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider" style={{ color: '#FACC15' }}>Fastest Response</div>
                  <div className="font-poppins font-bold text-sm text-white mt-0.5">WhatsApp Customer Service</div>
                </div>
                <WhatsAppButton label="Message Us" className="text-xs py-2 px-4" />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Map embed */}
        <ScrollReveal direction="left">
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 h-full min-h-80"
            style={{ boxShadow: '0 0 24px rgba(56,189,248,0.1)' }}>
            <iframe
              title="MFC Manikanta Food Court Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3792.0!2d83.4264539!3d17.9329716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a395748133598f5%3A0x55a71b2915059c48!2sMFC+MANIKANTA+FOOD+COURT!5e0!3m2!1sen!2sin!4v1699999999999"
              width="100%"
              height="100%"
              style={{ minHeight: 360, border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
)

const Home = () => (
  <main>
    <HeroSection />
    <BrandIntroSection />
    <CategoriesSection />
    <PopularSection />
    <BakerySection />
    <GalleryPreview />
    <ReviewsSection />
    <WhatsAppSection />
    <LocationSection />
  </main>
)

export default Home
