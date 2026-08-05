// components/FloatingWhatsApp.tsx
'use client'

import { motion } from 'motion/react'
import { Phone, MessageCircle } from 'lucide-react'

const phoneNumber = '2348035112404'

export default function FloatingWhatsApp() {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, '_blank')
  }

  const handleCall = () => {
    window.location.href = `tel:+${phoneNumber}`
  }

  return (
    <>
      {/* WhatsApp Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-4 md:right-6 z-40 p-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-colors"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.button>

      {/* Call Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleCall}
        className="fixed bottom-20 right-4 md:right-6 z-40 p-3 bg-secondary text-white rounded-full shadow-lg hover:bg-secondary/90 transition-colors"
        aria-label="Call us"
      >
        <Phone className="w-6 h-6" />
      </motion.button>
    </>
  )
}