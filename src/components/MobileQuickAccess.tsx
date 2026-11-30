import { Link, useLocation } from 'react-router-dom'
import { business } from '../data/business'

const MobileQuickAccess = () => {
  const { pathname } = useLocation()

  const isActive = (path: string) => pathname === path

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      {/* Top accent strip */}
      <div className="h-[2px] w-full section-accent-strip" />

      <div
        className="grid grid-cols-5 bg-slate-950/97 backdrop-blur-md"
        style={{ boxShadow: '0 -4px 24px rgba(0,0,0,0.6)' }}
      >

        {/* HOME */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-1 transition-colors ${isActive('/') ? 'bg-slate-800/60' : 'active:bg-slate-800'}`}
        >
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${isActive('/') ? 'bg-yellow-400/20 border border-yellow-400/50' : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke={isActive('/') ? '#FACC15' : '#94A3B8'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5 w-[18px] h-[18px]">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <span className={`text-[9px] font-poppins font-bold ${isActive('/') ? 'text-yellow-400' : 'text-slate-400'}`}>Home</span>
        </Link>

        {/* MENU */}
        <Link
          to="/menu"
          className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-1 transition-colors ${isActive('/menu') ? 'bg-slate-800/60' : 'active:bg-slate-800'}`}
        >
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${isActive('/menu') ? 'bg-pink-500/20 border border-pink-500/50' : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke={isActive('/menu') ? '#EC4899' : '#94A3B8'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
              <path d="M4 6h16M4 10h16M4 14h10M4 18h8" />
            </svg>
          </div>
          <span className={`text-[9px] font-poppins font-bold ${isActive('/menu') ? 'text-pink-400' : 'text-slate-400'}`}>Menu</span>
        </Link>

        {/* GALLERY */}
        <Link
          to="/gallery"
          className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-1 transition-colors ${isActive('/gallery') ? 'bg-slate-800/60' : 'active:bg-slate-800'}`}
        >
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${isActive('/gallery') ? 'bg-sky-400/20 border border-sky-400/50' : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke={isActive('/gallery') ? '#38BDF8' : '#94A3B8'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <span className={`text-[9px] font-poppins font-bold ${isActive('/gallery') ? 'text-sky-400' : 'text-slate-400'}`}>Gallery</span>
        </Link>

        {/* CONTACT */}
        <Link
          to="/#contact"
          className={`flex flex-col items-center justify-center gap-0.5 py-2.5 px-1 transition-colors active:bg-slate-800`}
        >
          <div className="w-8 h-8 rounded-xl flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.09-1.09a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
          </div>
          <span className="text-[9px] font-poppins font-bold text-slate-400">Contact</span>
        </Link>

        {/* DIRECTIONS */}
        <a
          href={business.address.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 px-1 active:bg-slate-800 transition-colors"
        >
          <div className="w-8 h-8 rounded-xl flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <span className="text-[9px] font-poppins font-bold text-slate-400">Directions</span>
        </a>

      </div>

      {/* iPhone home indicator safe area */}
      <div className="bg-slate-950" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }} />
    </div>
  )
}

export default MobileQuickAccess
