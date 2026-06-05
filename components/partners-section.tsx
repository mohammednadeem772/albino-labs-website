'use client'

import { motion } from 'framer-motion'

const PARTNERS = [
  { name: 'Healthcare Plus', logo: '🏥', color: 'from-blue-50 to-cyan-50' },
  { name: 'MediCare Solutions', logo: '⚕️', color: 'from-green-50 to-emerald-50' },
  { name: 'Patient First', logo: '🩺', color: 'from-purple-50 to-pink-50' },
  { name: 'Clinical Hub', logo: '🔬', color: 'from-orange-50 to-amber-50' },
  { name: 'Digital Health', logo: '📱', color: 'from-red-50 to-rose-50' },
  { name: 'Wellness Care', logo: '💊', color: 'from-indigo-50 to-blue-50' },
]

export default function PartnersSection() {
  const duplicatedPartners = [...PARTNERS, ...PARTNERS, ...PARTNERS]

  return (
    <section className="py-12 sm:py-16 bg-white border-y border-[#E5E7EB] overflow-hidden">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#6B7280] uppercase tracking-wider">Trusted By Leading Healthcare Providers</p>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mt-3">Our Partners</h3>
        </motion.div>

        {/* Auto-scrolling carousel */}
        <div className="relative overflow-hidden">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <motion.div
            className="flex gap-4 sm:gap-6 md:gap-8"
            animate={{ x: ['0%', '-33.33%'] }}
            transition={{
              duration: 30,
              ease: 'linear',
              repeat: Infinity,
            }}
          >
            {duplicatedPartners.map((partner, idx) => (
              <motion.div
                key={`${partner.name}-${idx}`}
                whileHover={{ scale: 1.05 }}
                className="flex-shrink-0 w-32 sm:w-40 md:w-48"
              >
                <div className={`bg-gradient-to-br ${partner.color} rounded-lg sm:rounded-xl p-4 sm:p-6 border border-[#E5E7EB] hover:border-[#16A34A]/30 shadow-sm hover:shadow-md transition-all h-full flex flex-col items-center justify-center gap-3 sm:gap-4`}>
                  <div className="text-4xl sm:text-5xl md:text-6xl">{partner.logo}</div>
                  <p className="text-sm sm:text-base font-semibold text-[#111827] text-center">{partner.name}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-8 sm:mt-12"
        >
          <p className="text-[#6B7280] text-sm sm:text-base">Join 500+ healthcare providers using AlbinoLabs</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary mt-4"
          >
            Become a Partner
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
