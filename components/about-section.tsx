'use client'

import { motion } from 'framer-motion'
import { Zap, Users, Target, Heart } from 'lucide-react'

const VALUES = [
  {
    icon: Heart,
    title: 'Patient-Centric',
    description: 'Every feature designed with patient care and experience at the core.'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Constantly evolving with latest healthcare technology and best practices.'
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Supporting healthcare providers with dedicated support and resources.'
  },
  {
    icon: Target,
    title: 'Excellence',
    description: 'Striving for the highest standards in software quality and security.'
  }
]

export default function AboutSection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-b from-white via-[#F0FDF4] to-white overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#16A34A]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-16 md:mb-24">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider px-3 py-1.5 bg-[#ECFDF5] rounded-full inline-block mb-4 sm:mb-6">Our Story</span>
            <h2 className="heading-section mb-4 sm:mb-6">
              Transforming Healthcare, <span className="bg-gradient-to-r from-[#16A34A] to-[#10B981] bg-clip-text text-transparent">One Clinic at a Time</span>
            </h2>
            <p className="body-lg text-[#6B7280] mb-6 sm:mb-8">
              AlbinoLabs was founded by healthcare technologists who witnessed firsthand the chaos of fragmented clinic operations. We saw doctors spending hours on paperwork instead of patient care, inventory getting lost in spreadsheets, and vital data scattered across incompatible systems.
            </p>
            <p className="body-lg text-[#6B7280] mb-8">
              Today, 500+ clinics and hospitals across India trust AlbinoLabs to manage their entire operations—from patient intake to prescriptions to pharmacy inventory. We've helped healthcare providers reclaim thousands of hours and focus on what matters: better patient care.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#16A34A]">500+</div>
                <div className="text-xs sm:text-sm text-[#6B7280] mt-1">Healthcare Providers</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#16A34A]">2M+</div>
                <div className="text-xs sm:text-sm text-[#6B7280] mt-1">Patients Served</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#16A34A]">99.9%</div>
                <div className="text-xs sm:text-sm text-[#6B7280] mt-1">Uptime SLA</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#16A34A]">5+</div>
                <div className="text-xs sm:text-sm text-[#6B7280] mt-1">Years of Service</div>
              </div>
            </div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl border border-[#E5E7EB]">
              <div className="aspect-square bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] p-8 sm:p-12 flex items-center justify-center">
                <picture>
                  <img
                    src="/images/about/transforming-healthcare.jpg"
                    alt="Transforming Healthcare"
                    className="w-full h-full object-cover rounded-lg"
                    onError={(e) => {
                      // If image fails, show icon instead
                      (e.target as HTMLImageElement).style.display = 'none'
                      const parent = (e.target as HTMLImageElement).parentElement
                      if (parent) {
                        parent.innerHTML = `
                          <div class="text-center flex flex-col items-center justify-center h-full">
                            <svg class="w-20 h-20 sm:w-24 sm:h-24 text-[#16A34A] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                            </svg>
                            <p class="text-lg sm:text-xl font-bold text-[#111827]">Transforming Healthcare</p>
                            <p class="text-sm text-[#6B7280] mt-2">With every clinic, every patient interaction</p>
                          </div>
                        `
                      }
                    }}
                  />
                </picture>
                {/* Fallback content */}
                <noscript>
                  <div className="text-center">
                    <svg className="w-20 h-20 sm:w-24 sm:h-24 text-[#16A34A] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <p className="text-lg sm:text-xl font-bold text-[#111827]">Transforming Healthcare</p>
                    <p className="text-sm text-[#6B7280] mt-2">With every clinic, every patient interaction</p>
                  </div>
                </noscript>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl font-bold text-[#111827] text-center mb-10 sm:mb-16"
          >
            Our Core Values
          </motion.h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {VALUES.map((value, idx) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-[#E5E7EB] hover:border-[#16A34A]/30 shadow-md hover:shadow-xl transition-all"
                >
                  <motion.div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] flex items-center justify-center mb-4"
                    whileHover={{ scale: 1.2, rotate: 12 }}
                  >
                    <Icon size={24} className="sm:w-7 sm:h-7 text-[#16A34A]" />
                  </motion.div>
                  <h4 className="text-lg sm:text-xl font-bold text-[#111827] mb-2">{value.title}</h4>
                  <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
