import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import AnimatedLogo from '../components/AnimatedLogo'
import WhatsAppButton from '../components/WhatsAppButton'
import { business } from '../data/business'

const About = () => (
  <main className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
    {/* Hero with 3-Color Themed Header */}
    <section className="relative py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white overflow-hidden border-b border-slate-800">
      <div className="absolute top-0 left-10 w-80 h-80 bg-yellow-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="w-4 h-1 rounded-full bg-yellow-400" />
              <span className="w-4 h-1 rounded-full bg-pink-500" />
              <span className="w-4 h-1 rounded-full bg-sky-400" />
            </div>
            <span className="text-xs font-poppins font-bold text-yellow-400 tracking-widest uppercase mb-3 block">
              About MFC Manikanta Food Court
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white mb-5 leading-tight">
              A 3-Decade Legacy<br />
              <span className="text-gradient-brand">Born in 1996</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
              MFC Manikanta Food Court is a cornerstone of Thagarapuvalasa dining.
              From our humble origins at the circle in 1996 to today's two-floor destination,
              families across Visakhapatnam gather here for authentic multi-cuisine dining and celebratory sweets.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl px-5 py-3.5 text-center shadow-lg">
                <div className="font-poppins font-black text-3xl text-yellow-400">30+</div>
                <div className="text-xs text-slate-400 mt-1 font-medium">Years of Service</div>
              </div>
              <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl px-5 py-3.5 text-center shadow-lg">
                <div className="font-poppins font-black text-3xl text-pink-400">3,899+</div>
                <div className="text-xs text-slate-400 mt-1 font-medium">Google Reviews</div>
              </div>
              <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl px-5 py-3.5 text-center shadow-lg">
                <div className="font-poppins font-black text-3xl text-sky-400">4.0 ★</div>
                <div className="text-xs text-slate-400 mt-1 font-medium">Rating on Maps</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <AnimatedLogo variant="full" size={200} animate={false} colorScheme="light" />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Story */}
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-black text-slate-900 mb-6 section-title-line">Our Journey & Philosophy</h2>
        </ScrollReveal>
        <div className="space-y-5 text-slate-600 text-base leading-relaxed">
          <ScrollReveal delay={0.1}>
            <p>
              MFC Manikanta Food Court traces its roots to December 1996, when a small sweet shop opened at the Thagarapuvalasa circle. Founded with a deep commitment to culinary authenticity and family hospitality, it established itself as the trusted place for celebrations and daily treats.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p>
              The ground floor developed into our premier Sweets, Bakery & Snacks counter — offering signature Andhra confections including Bobbatlu, Ariselu, and Pootharekulu, along with fresh Black Forest & Butterscotch pastries, puffs, and custom celebration cakes.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p>
              Upstairs, our multi-cuisine dining hall serves hearty Hyderabadi biryanis, wok-tossed fried rice and noodles, North Indian gravies, and fast-food pizzas and burgers in a welcoming, family-focused environment.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-16 bg-slate-50 border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-slate-900 section-title-line center">Why Diners Choose MFC</h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              emoji: '🍚',
              title: 'Famous Biryanis',
              desc: 'Mentioned in 58+ reviews — authentic recipes prepared with long-grain rice and traditional spices.',
              color: 'border-l-4 border-l-yellow-400',
            },
            {
              emoji: '🎂',
              title: 'Bakery Since 1996',
              desc: 'Custom celebration cakes, fresh pastries, and bakery bites for birthdays and family occasions.',
              color: 'border-l-4 border-l-pink-500',
            },
            {
              emoji: '🍬',
              title: 'Traditional Andhra Mithai',
              desc: 'Authentic Bobbatlu, Ariselu, and Pootharekulu prepared using age-old recipes.',
              color: 'border-l-4 border-l-sky-400',
            },
            {
              emoji: '👨‍👩‍👧‍👦',
              title: 'Spacious Family Dining',
              desc: 'Two floors designed for comfortable seating, group dining, and celebration gatherings.',
              color: 'border-l-4 border-l-yellow-400',
            },
            {
              emoji: '💬',
              title: 'WhatsApp Ordering & Inquiries',
              desc: 'Direct communication without signups or passwords. Ask anything instantly.',
              color: 'border-l-4 border-l-pink-500',
            },
            {
              emoji: '📍',
              title: 'Prime Main Road Location',
              desc: 'Conveniently situated on Bheemili-Thagarapuvalasa Road with easy access.',
              color: 'border-l-4 border-l-sky-400',
            },
          ].map(({ emoji, title, desc, color }) => (
            <ScrollReveal key={title}>
              <div className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-200 card-hover ${color}`}>
                <div className="text-3xl mb-4">{emoji}</div>
                <h3 className="font-poppins font-bold text-slate-900 text-base mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Location summary */}
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-black text-slate-900 mb-8 section-title-line">Visit Our Store</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="w-5 h-5 text-pink-500" />
              <h3 className="font-poppins font-bold text-slate-900 text-sm">Location</h3>
            </div>
            <p className="text-slate-600 text-sm">{business.address.full}</p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-sky-500" />
              <h3 className="font-poppins font-bold text-slate-900 text-sm">Timings</h3>
            </div>
            <p className="text-slate-600 text-sm">Open Daily · Closes 10:30 PM</p>
            <p className="text-xs text-pink-600 mt-1">{business.hours.peakTimes}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href={business.address.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MapPin className="w-4 h-4" /> Get Directions
          </a>
          <WhatsAppButton label="WhatsApp Enquiry" />
          <Link to="/menu" className="btn-outline border-slate-800 text-slate-900 hover:bg-slate-900 hover:text-white">
            Full Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  </main>
)

export default About

