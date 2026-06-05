'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Phone, MapPin, Clock } from 'lucide-react'

interface ContactSupportModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ContactSupportModal({ isOpen, onClose }: ContactSupportModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-[#16A34A] to-[#10B981] p-5 sm:p-8 md:p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />

              <button
                onClick={onClose}
                className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 hover:bg-white/20 rounded-full transition-colors z-10"
              >
                <X size={20} className="sm:w-6 sm:h-6 text-white" />
              </button>

              <div className="relative pr-8">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2">Get in Touch</h2>
                <p className="text-sm sm:text-base text-white/80">We're here to help. Reach out to our support team.</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 md:p-8 lg:p-12">
              {/* Contact Methods Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                {/* Email */}
                <motion.a
                  href="mailto:support@albinolabs.com"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 sm:p-6 rounded-lg sm:rounded-xl border border-[#E5E7EB] hover:border-[#16A34A]/30 hover:bg-[#F0FDF4] transition-all text-left shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg bg-[#ECFDF5] flex items-center justify-center flex-shrink-0">
                      <Mail size={18} className="sm:w-5 sm:h-5 text-[#16A34A]" />
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-[#111827]">Email</h3>
                  </div>
                  <p className="text-[#6B7280] text-xs sm:text-sm break-all">support@albinolabs.com</p>
                  <p className="text-xs text-[#9CA3AF] mt-1.5 sm:mt-2">Response: Within 2 hours</p>
                </motion.a>

                {/* Phone */}
                <motion.a
                  href="tel:+919876543210"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 sm:p-6 rounded-lg sm:rounded-xl border border-[#E5E7EB] hover:border-[#16A34A]/30 hover:bg-[#F0FDF4] transition-all text-left shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg bg-[#ECFDF5] flex items-center justify-center flex-shrink-0">
                      <Phone size={18} className="sm:w-5 sm:h-5 text-[#16A34A]" />
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-[#111827]">Phone</h3>
                  </div>
                  <p className="text-[#6B7280] text-xs sm:text-sm">+91 98765 43210</p>
                  <p className="text-xs text-[#9CA3AF] mt-1.5 sm:mt-2">Mon-Fri, 9AM-6PM IST</p>
                </motion.a>

                {/* Location */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="p-4 sm:p-6 rounded-lg sm:rounded-xl border border-[#E5E7EB] hover:border-[#16A34A]/30 hover:bg-[#F0FDF4] transition-all text-left shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg bg-[#ECFDF5] flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="sm:w-5 sm:h-5 text-[#16A34A]" />
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-[#111827]">Location</h3>
                  </div>
                  <p className="text-[#6B7280] text-xs sm:text-sm">India</p>
                  <p className="text-xs text-[#9CA3AF] mt-1.5 sm:mt-2">Across India</p>
                </motion.div>

                {/* Support Hours */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="p-4 sm:p-6 rounded-lg sm:rounded-xl border border-[#E5E7EB] hover:border-[#16A34A]/30 hover:bg-[#F0FDF4] transition-all text-left shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg bg-[#ECFDF5] flex items-center justify-center flex-shrink-0">
                      <Clock size={18} className="sm:w-5 sm:h-5 text-[#16A34A]" />
                    </div>
                    <h3 className="font-bold text-sm sm:text-base text-[#111827]">Support</h3>
                  </div>
                  <p className="text-[#6B7280] text-xs sm:text-sm">24/7 emergencies</p>
                  <p className="text-xs text-[#9CA3AF] mt-1.5 sm:mt-2">Priority support</p>
                </motion.div>
              </div>

              {/* FAQ Note */}
              <div className="bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] rounded-lg sm:rounded-xl p-4 sm:p-6 border border-[#A7F3D0] shadow-sm">
                <h3 className="font-bold text-sm sm:text-base text-[#111827] mb-1 sm:mb-2">Quick Help</h3>
                <p className="text-[#6B7280] text-xs sm:text-sm mb-3 sm:mb-4">Check our FAQ section for quick answers to common questions.</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="text-xs sm:text-sm font-semibold text-[#16A34A] hover:text-[#15803D] transition-colors"
                >
                  Go to FAQ →
                </motion.button>
              </div>

              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="w-full btn-primary mt-4 sm:mt-6"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
