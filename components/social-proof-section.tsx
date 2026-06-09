'use client'

import { motion } from 'framer-motion'
import { Award, Shield, Zap, TrendingUp, Users, Lock } from 'lucide-react'

const TRUST_BADGES = [
  {
    icon: Award,
    title: 'Industry Leading',
    description: 'Recognized by healthcare industry leaders'
  },
  {
    icon: Shield,
    title: 'SOC 2 Compliant',
    description: 'Enterprise security standards met'
  },
  {
    icon: Lock,
    title: 'HIPAA Ready',
    description: 'Healthcare data protection certified'
  },
  {
    icon: Zap,
    title: '99.9% Uptime',
    description: 'Reliable infrastructure guaranteed'
  },
  {
    icon: TrendingUp,
    title: 'Trusted Growth',
    description: '500+ clinics and counting'
  },
  {
    icon: Users,
    title: 'Expert Support',
    description: '24/7 dedicated healthcare specialists'
  }
]

const STATS = [
  {
    number: '500+',
    label: 'Active Clinics',
    subtext: 'Across India'
  },
  {
    number: '2M+',
    label: 'Patients Managed',
    subtext: 'Daily operations'
  },
  {
    number: '98%',
    label: 'Customer Satisfaction',
    subtext: 'NPS Score'
  },
  {
    number: '5+',
    label: 'Years in Business',
    subtext: 'Proven track record'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
}

export default function SocialProofSection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-b from-surface-alt via-white to-surface-alt overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 transform -translate-x-1/2 w-full h-96 bg-gradient-to-b from-primary/5 to-transparent blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wider px-3 py-1.5 bg-primary-light rounded-full inline-block mb-4 sm:mb-6">Trusted By Healthcare Leaders</span>
          <h2 className="heading-section mb-4 sm:mb-6">
            Built on Trust. Proven in Practice.
          </h2>
          <p className="body-lg max-w-3xl mx-auto px-2 text-muted">
            Enterprise-grade security, proven reliability, and the trust of 500+ healthcare providers nationwide.
          </p>
        </motion.div>

        {/* Trust Badges Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {TRUST_BADGES.map((badge) => {
            const Icon = badge.icon
            return (
              <motion.div
                key={badge.title}
                variants={itemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group"
              >
                <div className="relative h-full bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-border hover:border-primary/30 shadow-md hover:shadow-lg transition-all">
                  {/* Top line accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-end transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-2xl" />

                  {/* Icon */}
                  <motion.div
                    className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-light group-hover:bg-primary-lighter transition-colors"
                    whileHover={{ scale: 1.15, rotate: 12 }}
                  >
                    <Icon size={24} className="text-primary" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="heading-card mb-2 group-hover:text-primary transition-colors">
                    {badge.title}
                  </h3>
                  <p className="body-sm text-muted">
                    {badge.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Stats Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent my-12 sm:my-16" />

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 sm:mb-16"
        >
          <h3 className="heading-subsection text-center mb-10 sm:mb-12">By The Numbers</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="text-center p-6 bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-md transition-all"
              >
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm sm:text-base font-semibold text-dark mb-1">{stat.label}</div>
                <div className="text-xs text-muted">{stat.subtext}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certification Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-r from-primary-light to-primary-lighter rounded-2xl p-8 sm:p-12 border border-primary-muted text-center"
        >
          <h3 className="heading-card mb-2">Enterprise Security Verified</h3>
          <p className="text-muted mb-6">
            All data encrypted with AES-256-GCM. Regular security audits. HIPAA-ready architecture. Compliance certifications available upon request.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            View Security Details
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
