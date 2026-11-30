import { motion } from 'framer-motion'
import { business } from '../data/business'

interface WhatsAppButtonProps {
  itemName?: string
  variant?: 'float' | 'inline' | 'card'
  label?: string
  className?: string
}

const WhatsAppIcon = () => (
  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const buildMessage = (itemName?: string) => {
  if (itemName) {
    return `Hello MFC! I would like to enquire about *${itemName}*. Please share the availability and details. Thank you!`
  }
  return business.whatsapp.defaultMessage
}

export const FloatingWhatsApp = () => {
  const message = buildMessage()
  const href = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gradient-to-r from-pink-500 to-sky-400 hover:from-yellow-400 hover:via-pink-500 hover:to-sky-400 text-white rounded-full shadow-2xl cursor-pointer overflow-hidden border border-white/30"
      style={{ boxShadow: '0 8px 30px rgba(236, 72, 153, 0.45)' }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 1.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-pink-400 animate-ping opacity-30" />
      <span className="relative flex items-center gap-2 px-4 py-3">
        <WhatsAppIcon />
        <span className="hidden sm:block text-sm font-poppins font-semibold pr-1">Enquire on WhatsApp</span>
      </span>
    </motion.a>
  )
}

const WhatsAppButton = ({
  itemName,
  variant = 'inline',
  label,
  className = '',
}: WhatsAppButtonProps) => {
  const message = buildMessage(itemName)
  const href = `https://wa.me/${business.whatsapp.number}?text=${encodeURIComponent(message)}`
  const displayLabel = label ?? (itemName ? 'Enquire on WhatsApp' : 'WhatsApp Enquiry')

  if (variant === 'card') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-pink-50 hover:bg-gradient-to-r hover:from-pink-500 hover:to-sky-400 text-pink-600 hover:text-white text-xs font-poppins font-semibold border border-pink-200 hover:border-pink-500 transition-all duration-300 ${className}`}
      >
        <WhatsAppIcon />
        {displayLabel}
      </a>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-whatsapp ${className}`}
    >
      <WhatsAppIcon />
      {displayLabel}
    </a>
  )
}

export default WhatsAppButton
