'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Zap } from 'lucide-react'

const OUTCOMES = [
  { icon: '⏱️', label: 'Time Saved', value: '67%', detail: 'Less admin work' },
  { icon: '📈', label: 'Patients', value: '+30%', detail: 'More capacity' },
  { icon: '😊', label: 'Satisfaction', value: '45%', detail: 'Better outcomes' },
  { icon: '💰', label: 'Revenue', value: '₹50K+', detail: 'Saved annually' }
]

const FEATURES = [
  'Real-time patient queue management with token system',
  'EMR with one-click PDF prescriptions and clinical suggestions',
  'Pharmacy management: formulary, inventory (FEFO), billing, GST',
  'Multi-doctor scheduling with availability templates and leaves',
  'Complete audit trail for compliance and security',
  'White-label customization: logos, colors, branding'
]

export default function SolutionSection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-br from-primary via-primary-hover to-primary-end text-white overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider px-3 py-1.5 bg-white/20 rounded-full inline-block mb-4 sm:mb-6">The Solution</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
            One Platform. All Operations.
          </h2>
          <p className="text-base sm:text-lg md:text-xl font-light max-w-3xl mx-auto px-2 text-white/90">
            AlbinoLabs unifies every aspect of clinic management into a single, intuitive system. No more scattered tools. No more manual processes. Just streamlined operations and better patient care.
          </p>
        </motion.div>

        {/* Before/After Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 sm:mb-20"
        >
          {/* Before */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="heading-card text-white mb-6">❌ The Old Way</h3>
            <ul className="space-y-4">
              {['Paper-based patient records', 'Manual scheduling with handwritten notes', 'Spreadsheet pharmacy inventory', 'No real-time queue visibility', 'Incomplete audit trails', 'Multiple disconnected systems'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-red-300 mt-1">✕</span>
                  <span className="text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-8 border border-white/40 md:border-white/60 shadow-xl">
            <h3 className="heading-card text-white mb-6">✅ With AlbinoLabs</h3>
            <ul className="space-y-4">
              {['Digital EMR with complete history', 'Smart scheduling with instant updates', 'Real-time pharmacy inventory (FEFO)', 'Live token queue with wait times', 'Complete compliance audit trail', 'Everything in one unified system'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-white/80 flex-shrink-0 mt-0.5" />
                  <span className="text-white">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Outcomes Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20"
        >
          {OUTCOMES.map((outcome, idx) => (
            <motion.div
              key={outcome.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
              className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-white/20 hover:border-white/40 hover:bg-white/15 transition-all"
            >
              <div className="text-3xl sm:text-4xl mb-2">{outcome.icon}</div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{outcome.value}</div>
              <div className="text-xs sm:text-sm font-semibold text-white/80 mb-2">{outcome.label}</div>
              <div className="text-xs text-white/60">{outcome.detail}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h3 className="heading-subsection text-white mb-8 text-center">What You Get</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.05 }}
                className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
              >
                <Zap size={20} className="text-yellow-300 flex-shrink-0 mt-0.5" />
                <span className="text-white/90">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-white/90 text-base sm:text-lg mb-6">
            See how it works. See how it transforms your clinic.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
          >
            Watch Demo
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
