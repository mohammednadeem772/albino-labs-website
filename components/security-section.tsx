'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Eye, Radio, CheckCircle2, Database } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

const SECURITY_FEATURES = [
  {
    icon: Shield,
    title: 'JWT Authentication',
    desc: 'Token-based secure authentication with refresh tokens and 24-hour expiry',
    details: 'Industry-standard JWT tokens with automatic refresh mechanism'
  },
  {
    icon: Eye,
    title: 'Role-Based Access',
    desc: '165+ granular permissions across 12 system roles',
    details: 'Fine-grained access control with custom role creation'
  },
  {
    icon: Database,
    title: 'Tenant Isolation',
    desc: 'Database-level isolation per clinic/company',
    details: 'Multi-tenant architecture with complete data separation'
  },
  {
    icon: Lock,
    title: 'AES-256 Encryption',
    desc: 'Military-grade AES-256-GCM encryption for all credentials',
    details: 'All SMTP and storage credentials encrypted at rest'
  },
  {
    icon: Radio,
    title: 'Audit Logs',
    desc: 'Complete audit trail of all user actions and data changes',
    details: 'Compliance-ready activity tracking and reporting'
  },
  {
    icon: CheckCircle2,
    title: 'Rate Limiting',
    desc: 'Automatic rate limiting to prevent abuse and attacks',
    details: 'Per-IP and per-user request throttling'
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

export default function SecuritySection() {
  const { setIsBookDemoOpen } = useModals()

  return (
    <section className="py-20 sm:py-28 md:py-40 bg-gradient-to-b from-surface-alt via-white to-surface-alt overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl opacity-40" />
        <div className="absolute -bottom-32 left-0 w-80 h-80 bg-primary-end/3 rounded-full blur-3xl opacity-40" />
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-light to-primary-lighter border border-primary-muted mb-6 sm:mb-8 shadow-sm"
          >
            <span className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider">Security & Compliance</span>
          </motion.div>

          <h2 className="heading-section mb-6 sm:mb-8 px-2">
            Your Data is <span className="bg-gradient-to-r from-primary to-primary-end bg-clip-text text-transparent">Always Protected</span>
          </h2>

          <p className="body-lg max-w-3xl mx-auto px-4 text-muted">
            Enterprise-grade security with healthcare compliance. Medical records protected with industry-standard encryption and audit trails.
          </p>
        </motion.div>

        {/* Security Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {SECURITY_FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group"
              >
                <div className="relative h-full bg-white rounded-2xl p-8 border border-border hover:border-primary/40 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-end transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                  {/* Icon container */}
                  <motion.div
                    className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary-light to-primary-lighter shadow-md group-hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.15, rotate: 8 }}
                  >
                    <Icon size={32} className="text-primary group-hover:text-primary-end transition-colors" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="heading-card mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="body-sm text-muted mb-3">
                    {feature.desc}
                  </p>
                  <p className="text-subtle text-sm flex-grow pb-4 border-b border-border group-hover:border-primary/20 transition-colors">
                    {feature.details}
                  </p>

                  {/* Checkmark */}
                  <motion.div
                    className="mt-4 flex items-center text-primary text-sm font-semibold gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ opacity: 0 }}
                    whileHover={{ x: 4 }}
                  >
                    <CheckCircle2 size={18} />
                    <span>Enterprise-ready</span>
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
          <p className="text-muted mb-6 text-base sm:text-lg">
            Need compliance certification details? Let&apos;s discuss security requirements.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsBookDemoOpen(true)}
            className="btn-secondary"
          >
            Request Security Overview
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
