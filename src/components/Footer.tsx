import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react'
import AnimatedLogo from './AnimatedLogo'
import { business } from '../data/business'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white border-t border-slate-800">
      {/* Animated Triple-Color Accent Strip */}
      <div className="section-accent-strip" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3.5 mb-4">
              <AnimatedLogo variant="icon" size={48} animate={false} colorScheme="light" />
              <div>
                <div className="flex items-center font-poppins font-black text-2xl tracking-wide">
                  <span className="text-yellow-400">M</span>
                  <span className="text-pink-500">F</span>
                  <span className="text-sky-400">C</span>
                </div>
                <div className="text-[9.5px] font-bold text-yellow-300 tracking-widest uppercase">
                  Manikanta Food Court
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Thagarapuvalasa's beloved multi-cuisine food court and bakery — serving families with authentic flavours since 1996.
            </p>
            <div className="flex items-center gap-2 text-sm text-sky-300 font-semibold">
              <span className="inline-block w-2.5 h-2.5 bg-pink-500 rounded-full animate-pulse shadow-sm shadow-pink-500" />
              Open Daily · Closes 10:30 PM
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-poppins font-bold text-white mb-5 text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-400" />
              Explore
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Full Menu', path: '/menu' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'About MFC', path: '/about' },
                { label: 'Location & Contact', path: '/#contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-yellow-300 transition-colors text-sm font-semibold flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-yellow-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Highlights */}
          <div>
            <h3 className="font-poppins font-bold text-white mb-5 text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pink-500" />
              Menu Highlights
            </h3>
            <ul className="space-y-3">
              {[
                'Biryanis', 'Starters & Snacks', 'Indo-Chinese', 'North Indian',
                'Pizza & Burgers', 'Cakes & Pastries', 'Indian Sweets', 'Milkshakes',
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/menu"
                    className="text-slate-400 hover:text-pink-300 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-slate-700 rounded-full group-hover:bg-pink-500 transition-colors" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-poppins font-bold text-white mb-5 text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              Contact & Location
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${business.phone.primaryRaw}`}
                  className="flex items-start gap-3 group"
                >
                  <Phone className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-slate-300 group-hover:text-yellow-300 transition-colors font-medium">
                      {business.phone.primary}
                    </div>
                    <div className="text-xs text-slate-500">Primary Contact</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={business.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <MapPin className="w-4 h-4 text-pink-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm text-slate-300 group-hover:text-pink-200 transition-colors leading-relaxed">
                      {business.address.line2},<br />
                      {business.address.city} – {business.address.pincode}
                    </div>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-sky-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm text-slate-300 font-medium">Open Daily</div>
                  <div className="text-xs text-sky-300 font-semibold">Closes 10:30 PM</div>
                </div>
              </li>
              <li>
                <a
                  href={`https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(business.whatsapp.defaultMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-sky-400 hover:from-yellow-400 hover:via-pink-500 hover:to-sky-400 text-white text-sm font-poppins font-bold px-4 py-2 rounded-full transition-all mt-2 shadow-lg"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Platform links */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-xs text-center sm:text-left">
              © {year} MFC Manikanta Food Court, Thagarapuvalasa, Visakhapatnam. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={business.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-yellow-300 transition-colors flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" />
                View on Google Maps
              </a>
              <a
                href={business.deliveryPlatforms[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-sky-300 transition-colors flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3" />
                Order on Swiggy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Brand tagline strip — bottom of footer */}
      <div className="border-t border-slate-800 py-3 px-4 text-center">
        <span className="font-poppins text-xs font-semibold tracking-wide flex items-center justify-center flex-wrap gap-2 sm:gap-4">
          <span className="flex items-center gap-1.5 text-yellow-300">
            <span className="w-2 h-2 rounded-full bg-yellow-400" />
            Manikanta Food Court &amp; Live Bakery
          </span>
          <span className="text-slate-700">|</span>
          <span className="text-pink-400 font-bold">
            Thagarapuvalasa · Est. 1996
          </span>
        </span>
      </div>
    </footer>
  )
}

export default Footer
