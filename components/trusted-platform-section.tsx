'use client'

import { motion } from 'framer-motion'
import AnimatedCheckmark from './animated-checkmark'

const BADGES = [
  'Multi-Tenant SaaS',
  'Role-Based Access',
  'Secure Infrastructure',
  'Real-Time Operations',
  'White-Label Ready'
]

export default function TrustedPlatformSection() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container-max">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="heading-section text-center mb-12 sm:mb-16"
        >
          Trusted by Healthcare Providers
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
          {BADGES.map((badge, idx) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.05 }}
              className="card text-center flex items-center justify-center min-h-[140px] bg-gradient-to-br from-white to-[#F5F5F5] hover:shadow-lg transition-all"
            >
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: idx * 0.1 }}
                  className="mb-3"
                >
                  <div className="w-8 h-8 bg-[#00A86B]/10 rounded-full flex items-center justify-center">
                    <AnimatedCheckmark />
                  </div>
                </motion.div>
                <p className="font-medium text-sm sm:text-base text-[#333333]">{badge}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
