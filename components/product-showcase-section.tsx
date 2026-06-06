'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Zap, Package, Users, X } from 'lucide-react'

const SHOWCASES = [
  {
    title: 'Appointment Dashboard',
    description: 'Real-time appointment board with token queue, status tracking, and instant assign-to-doctor.',
    fullDescription: 'Manage your entire clinic workflow from a single dashboard. Real-time token queue tracking with color-coded priorities, instant doctor assignment, and automated reminders. See patient wait times, manage doctor availability, and optimize clinic flow.',
    image: '/screenshots/dashboard-appointment.png',
    icon: Clock,
    color: 'from-[#FEF3C7] to-[#FDE68A]',
    features: [
      'Real-time token queue',
      'Color-coded priorities',
      'Instant doctor assignment',
      'Automated reminders',
      'Wait time tracking',
      'Multi-doctor support'
    ]
  },
  {
    title: 'Consultation & EMR',
    description: 'Complete consultation interface with vitals, diagnosis, and one-click prescription PDF generation.',
    fullDescription: 'Streamlined consultation workflow with structured EMR templates, vital sign integration, clinical suggestions, and instant PDF prescription generation. AI-powered suggestions, quick picks, and complete documentation in seconds.',
    image: '/screenshots/consultation-emr.png',
    icon: Zap,
    color: 'from-[#FCE7F3] to-[#FBCFE8]',
    features: [
      'Structured EMR templates',
      'Vital sign integration',
      'AI clinical suggestions',
      'One-click PDF prescriptions',
      'Quick pick medications',
      'Complete documentation'
    ]
  },
  {
    title: 'Pharmacy Operations',
    description: 'Full pharmacy suite: formulary, batch inventory (FEFO), dispensing, invoicing, and GST billing.',
    fullDescription: 'Complete pharmacy management with FEFO inventory tracking, batch management, automated GST billing, supplier integration, and stock alerts. Real-time inventory, expiry management, and automated ordering.',
    image: '/screenshots/pharmacy-operations.png',
    icon: Package,
    color: 'from-[#E8D5FF] to-[#DDD6FE]',
    features: [
      'FEFO inventory tracking',
      'Batch management',
      'Expiry alerts',
      'GST billing',
      'Supplier integration',
      'Stock automation'
    ]
  },
  {
    title: 'Patient Records',
    description: 'Unified patient profile with timeline, documents, prescriptions, vitals, and medical history.',
    fullDescription: 'Comprehensive patient profiles with complete medical history, document management, prescription tracking, and audit trail for compliance. Access complete patient journey with all consultations, vitals, and prescriptions in one place.',
    image: '/screenshots/patient-records.png',
    icon: Users,
    color: 'from-[#DBEAFE] to-[#BFDBFE]',
    features: [
      'Complete medical history',
      'Document management',
      'Prescription tracking',
      'Vitals timeline',
      'Audit trail',
      'Compliance ready'
    ]
  }
]

export default function ProductShowcaseSection() {
  const [selectedShowcase, setSelectedShowcase] = useState<typeof SHOWCASES[0] | null>(null)

  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-[#FAFBFF] to-white overflow-hidden">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block mb-6"
          >
            <span className="text-sm font-semibold text-[#16A34A] uppercase tracking-wider">Product Showcase</span>
          </motion.div>
          <h2 className="heading-section mb-6">
            Powerful Features In Action
          </h2>
          <p className="body-lg max-w-3xl mx-auto text-[#6B7280]">
            See how AlbinoLabs brings every aspect of clinic management together seamlessly
          </p>
        </motion.div>

        {/* Showcases */}
        <div className="space-y-24">
          {SHOWCASES.map((showcase, idx) => {
            const Icon = showcase.icon
            const isReverse = idx % 2 === 1
            return (
              <motion.div
                key={showcase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${isReverse ? 'lg:auto-cols-fr' : ''}`}
              >
                {/* Text Content */}
                <motion.div
                  initial={{ opacity: 0, x: isReverse ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={isReverse ? 'lg:order-2' : ''}
                >
                  <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-lg mb-6 bg-gradient-to-r ${showcase.color}`}>
                    <Icon size={20} className="text-[#16A34A]" />
                    <span className="text-sm font-semibold text-[#111827]">Feature</span>
                  </div>

                  <h3 className="heading-subsection mb-4">
                    {showcase.title}
                  </h3>

                  <p className="body-lg text-[#6B7280] mb-6">
                    {showcase.fullDescription}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {showcase.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-[#16A34A] rounded-full" />
                        </div>
                        <span className="text-[#6B7280]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedShowcase(showcase)}
                    className="btn-primary"
                  >
                    Learn More
                  </motion.button>
                </motion.div>

                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, x: isReverse ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={isReverse ? 'lg:order-1' : ''}
                >
                  <div className="relative group">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#16A34A]/20 to-[#10B981]/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300" />

                    {/* Image card */}
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#E5E7EB] group-hover:border-[#16A34A]/30 transition-all bg-black">
                      <picture>
                        <source srcSet={`${showcase.image}?w=1200&h=675&auto=format&q=80`} type="image/webp" />
                        <img
                          src={showcase.image}
                          alt={showcase.title}
                          className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          width="1200"
                          height="675"
                        />
                      </picture>
                      {/* Fallback placeholder if image not found */}
                      <noscript>
                        <div className={`w-full aspect-video bg-gradient-to-br ${showcase.color} flex items-center justify-center`}>
                          <div className="text-center">
                            <Icon size={48} className="text-[#16A34A] mx-auto mb-4" />
                            <p className="text-[#111827] font-semibold text-lg">{showcase.title}</p>
                          </div>
                        </div>
                      </noscript>
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Showcase Detail Modal */}
      <AnimatePresence>
        {selectedShowcase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedShowcase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden"
            >
              {/* Image Header */}
              <div className={`relative h-64 sm:h-96 overflow-hidden bg-black`}>
                <img
                  src={selectedShowcase.image}
                  alt={selectedShowcase.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <button
                  onClick={() => setSelectedShowcase(null)}
                  className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-colors z-10 bg-black/40 backdrop-blur-sm"
                >
                  <X size={24} className="text-white" />
                </button>
              </div>

              {/* Content */}
              <div className="p-8 sm:p-12">
                <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-lg mb-6 bg-gradient-to-r ${selectedShowcase.color}`}>
                  {selectedShowcase && <selectedShowcase.icon size={20} className="text-[#16A34A]" />}
                  <span className="text-sm font-semibold text-[#111827]">Feature</span>
                </div>

                <h2 className="text-4xl font-bold text-[#111827] mb-4">{selectedShowcase.title}</h2>

                <p className="text-lg text-[#6B7280] leading-relaxed mb-8">
                  {selectedShowcase.fullDescription}
                </p>

                {/* Features list */}
                <div className="mb-8">
                  <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4">Key Capabilities</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedShowcase.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 bg-[#16A34A] rounded-full" />
                        </div>
                        <span className="text-[#6B7280]">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedShowcase(null)}
                    className="btn-secondary flex-1"
                  >
                    Close
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary flex-1"
                  >
                    Start Free Trial
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
