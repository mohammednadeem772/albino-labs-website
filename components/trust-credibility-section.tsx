'use client'

import { motion } from 'framer-motion'
import { Database, Shield, Zap, Layers, Palette, Lock } from 'lucide-react'

const TRUST_ITEMS = [
  {
    icon: Database,
    title: 'Multi-Tenant SaaS',
    description: 'Database-level isolation with complete data privacy. One platform, unlimited independent clinics.',
    color: 'from-blue-50 to-cyan-50',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Shield,
    title: 'Role-Based Access',
    description: '165+ granular permissions across 12 system roles. Enterprise-grade access control with audit logs.',
    color: 'from-green-50 to-emerald-50',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Lock,
    title: 'Enterprise Encryption',
    description: 'AES-256-GCM encryption for all credentials. Medical records protected with industry-standard security.',
    color: 'from-purple-50 to-violet-50',
    gradient: 'from-purple-500 to-violet-500'
  },
  {
    icon: Zap,
    title: 'Real-Time Operations',
    description: 'Socket.io powered live updates. Instant token queue updates, notifications, and real-time collaboration.',
    color: 'from-amber-50 to-orange-50',
    gradient: 'from-amber-500 to-orange-500'
  },
  {
    icon: Palette,
    title: 'White-Label Ready',
    description: 'Fully customizable branding. Logos, colors, fonts, themes — make it entirely your own.',
    color: 'from-pink-50 to-rose-50',
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    icon: Layers,
    title: 'Secure Infrastructure',
    description: '99.9% uptime SLA. JWT authentication, rate limiting, audit trails, and compliance-ready architecture.',
    color: 'from-indigo-50 to-blue-50',
    gradient: 'from-indigo-500 to-blue-500'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

export default function TrustCredibilitySection() {
  return (
    <section className="py-20 sm:py-28 md:py-40 bg-gradient-to-b from-white via-[#F0FDF4] to-white overflow-hidden relative">
      {/* Background animated elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 sm:w-96 sm:h-96 bg-[#16A34A]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-72 h-72 sm:w-80 sm:h-80 bg-[#10B981]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20 md:mb-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] border border-[#A7F3D0] mb-6 sm:mb-8 shadow-sm"
          >
            <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider">Enterprise-Grade</span>
          </motion.div>

          <h2 className="heading-section mb-6 sm:mb-8 px-2">
            Built for <span className="bg-gradient-to-r from-[#16A34A] to-[#10B981] bg-clip-text text-transparent">Trust & Scale</span>
          </h2>

          <p className="body-lg max-w-3xl mx-auto px-4 text-[#6B7280]">
            Enterprise-grade infrastructure with security, isolation, and compliance built into every layer. Trusted by 500+ clinics worldwide.
          </p>
        </motion.div>

        {/* Trust Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <div className="relative h-full bg-white rounded-2xl p-8 border border-[#E5E7EB] hover:border-[#16A34A]/40 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
                  {/* Animated gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10`} />

                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#16A34A] to-[#10B981] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                  {/* Icon container with gradient */}
                  <motion.div
                    className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} shadow-md group-hover:shadow-lg transition-all duration-300`}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                  >
                    <Icon size={32} className="text-[#16A34A] group-hover:text-[#10B981] transition-colors" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="heading-feature mb-3 group-hover:text-[#16A34A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="body-sm text-[#6B7280] flex-grow">
                    {item.description}
                  </p>

                  {/* Subtle indicator */}
                  <motion.div
                    className="mt-6 flex items-center text-[#16A34A] text-sm font-semibold gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ x: 4 }}
                  >
                    <span>Learn more</span>
                    <span className="text-lg">→</span>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-[#6B7280] mb-6 text-base sm:text-lg">
            Ready to experience enterprise-grade healthcare management?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Schedule Security Review
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
