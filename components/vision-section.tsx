'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Globe, Rocket, Sparkles } from 'lucide-react'

const VISION_POINTS = [
  {
    icon: Lightbulb,
    title: 'Universal Healthcare Access',
    description: 'Making advanced healthcare management technology accessible to every clinic, regardless of size or location.'
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description: 'Expanding to serve healthcare providers worldwide, adapting to local needs while maintaining global standards.'
  },
  {
    icon: Rocket,
    title: 'Continuous Innovation',
    description: 'Pioneering AI-driven healthcare solutions that anticipate patient needs and improve clinical outcomes.'
  },
  {
    icon: Sparkles,
    title: 'Empowered Providers',
    description: 'Giving doctors and nurses the time back to focus on what matters most - patient care.'
  }
]

export default function VisionSection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-white overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-40 left-1/2 transform -translate-x-1/2 w-full h-96 bg-gradient-to-t from-[#ECFDF5] to-transparent blur-3xl opacity-40" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider px-3 py-1.5 bg-[#ECFDF5] rounded-full inline-block mb-4 sm:mb-6">Our Vision</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] mb-4 sm:mb-6 leading-tight">
            The Future of <span className="bg-gradient-to-r from-[#16A34A] to-[#10B981] bg-clip-text text-transparent">Healthcare Technology</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#6B7280] font-light max-w-3xl mx-auto px-2">
            We envision a world where healthcare management is so intuitive and efficient that clinics can focus entirely on providing exceptional patient care.
          </p>
        </motion.div>

        {/* Vision points grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {VISION_POINTS.map((point, idx) => {
            const Icon = point.icon
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-[#A7F3D0]/30 hover:border-[#16A34A]/50 shadow-md hover:shadow-xl transition-all h-full">
                  {/* Top line accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#16A34A] to-[#10B981] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-2xl" />

                  <motion.div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-white flex items-center justify-center mb-4 sm:mb-6 group-hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.2, rotate: 12 }}
                  >
                    <Icon size={24} className="sm:w-7 sm:h-7 text-[#16A34A]" />
                  </motion.div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#111827] mb-2 sm:mb-3 group-hover:text-[#16A34A] transition-colors">
                    {point.title}
                  </h3>
                  <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center bg-gradient-to-r from-[#ECFDF5] via-[#D1FAE5] to-[#ECFDF5] rounded-xl sm:rounded-2xl p-8 sm:p-12 border border-[#A7F3D0] shadow-lg"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-[#111827] mb-3 sm:mb-4">
            Join Us in Shaping Healthcare's Future
          </h3>
          <p className="text-[#6B7280] mb-6 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Be part of a mission to transform healthcare delivery through innovative technology and human-centered design.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
