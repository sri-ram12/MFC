import { Phone, AlertTriangle } from 'lucide-react'
import AnimatedLogo from './AnimatedLogo'
import WhatsAppButton from './WhatsAppButton'
import { business } from '../data/business'

const EmergencyStopScreen = ({ message }: { message: string }) => (
  <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6 relative overflow-hidden">
    <div className="absolute top-0 left-0 right-0 h-1.5 section-accent-strip" />
    <div
      className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
      style={{ background: 'radial-gradient(circle, #FACC15 0%, transparent 70%)' }}
    />
    <div
      className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
      style={{ background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)' }}
    />

    <div className="relative z-10 max-w-lg w-full bg-slate-900/90 border border-pink-500/40 rounded-3xl p-8 text-center shadow-2xl">
      <div className="flex justify-center mb-4">
        <AnimatedLogo variant="icon" size={76} animate={false} colorScheme="light" />
      </div>

      <div className="inline-flex items-center gap-2 bg-pink-500/15 border border-pink-500/40 text-pink-400 text-xs font-poppins font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
        <AlertTriangle className="w-4 h-4" />
        Temporarily Paused
      </div>

      <h1 className="text-2xl sm:text-3xl font-black text-white mb-3">
        We&apos;ll Be Right Back
      </h1>

      <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-7">
        {message}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={`tel:${business.phone.primaryRaw}`}
          className="btn-primary w-full sm:w-auto justify-center"
        >
          <Phone className="w-4 h-4" />
          Call {business.phone.primary}
        </a>
        <WhatsAppButton label="WhatsApp Us" className="w-full sm:w-auto justify-center" />
      </div>

      <p className="text-xs text-slate-500 mt-6 font-poppins">
        {business.address.full}
      </p>
    </div>
  </div>
)

export default EmergencyStopScreen
