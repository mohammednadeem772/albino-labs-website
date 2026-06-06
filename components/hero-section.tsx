'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

export default function HeroSection() {
  const { setIsBookDemoOpen, setIsVideoOpen } = useModals()

  return (
    <section className="relative pt-16 pb-12 sm:pt-32 md:pt-40 sm:pb-24 md:pb-32 lg:pb-40 bg-gradient-to-br from-white via-white to-[#F0FDF4] overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-[#16A34A]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-5 sm:bottom-10 right-5 sm:right-10 w-56 h-56 sm:w-96 sm:h-96 bg-[#10B981]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#ECFDF5] border border-[#D1FAE5] mb-6 sm:mb-8 shadow-sm"
            >
              <Sparkles size={16} className="text-[#16A34A]" />
              <span className="text-xs sm:text-sm font-semibold text-[#16A34A]">Now used by 500+ clinics</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="heading-hero mb-6 sm:mb-8"
            >
              The Modern Healthcare <span className="bg-gradient-to-r from-[#16A34A] to-[#10B981] bg-clip-text text-transparent">Operating System</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="body-lg mb-8 sm:mb-10 text-[#6B7280]"
            >
              Appointments, EMR, Pharmacy, Inventory, Scheduling, and Patient Care — Unified in One Platform. All integrated. No more chaos.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookDemoOpen(true)}
                className="btn-primary px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg inline-flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl flex-1 sm:flex-none"
              >
                Book Demo
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <ArrowRight size={18} className="sm:w-5 sm:h-5" />
                </motion.span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsVideoOpen(true)}
                className="btn-secondary px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg inline-flex items-center justify-center gap-2 shadow-md hover:shadow-lg flex-1 sm:flex-none"
              >
                Watch Product Tour
                <span className="text-lg">▶</span>
              </motion.button>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-[#E5E7EB] flex flex-col sm:flex-row gap-6 sm:gap-8"
            >
              <div className="flex-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#16A34A]">500+</div>
                <div className="text-xs sm:text-sm text-[#6B7280] mt-1.5 font-medium">Active Clinics</div>
              </div>
              <div className="flex-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#16A34A]">50K+</div>
                <div className="text-xs sm:text-sm text-[#6B7280] mt-1.5 font-medium">Patients Managed</div>
              </div>
              <div className="flex-1">
                <div className="text-2xl sm:text-3xl font-bold text-[#16A34A]">99.9%</div>
                <div className="text-xs sm:text-sm text-[#6B7280] mt-1.5 font-medium">Uptime SLA</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Embedded Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="lg:order-last"
          >
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#16A34A]/20 to-[#10B981]/20 rounded-3xl blur-2xl group-hover:blur-xl transition-all duration-300" />

              {/* Video container - Placeholder for real demo video */}
              <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl border border-[#E5E7EB] bg-black">
                <div className="aspect-video w-full bg-gradient-to-br from-[#1F2937] to-[#111827] flex items-center justify-center">
                  {/* Placeholder for demo video - Replace with real YouTube/Vimeo embed */}
                  <button
                    onClick={() => setIsVideoOpen(true)}
                    className="flex flex-col items-center gap-4 hover:scale-110 transition-transform duration-300"
                  >
                    <div className="w-20 h-20 rounded-full bg-[#16A34A]/20 flex items-center justify-center group-hover:bg-[#16A34A]/30 transition-colors">
                      <svg className="w-10 h-10 text-[#16A34A] fill-current" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="text-white font-semibold text-lg">Watch Demo</span>
                    <span className="text-[#9CA3AF] text-sm">AlbinoLabs Product Tour (2 min)</span>
                  </button>
                  {/* TODO: Replace with real demo video URL when available */}
                  {/* Example: https://www.youtube.com/embed/YOUR_VIDEO_ID */}
                </div>
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
