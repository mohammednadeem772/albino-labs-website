'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users,
  Calendar,
  Zap,
  FileText,
  Activity,
  MessageSquare,
  Pill,
  BarChart3,
  Clock,
  Shield,
  Lock,
  Globe,
  X,
  ArrowRight,
  Sparkles
} from 'lucide-react'

const FEATURES = [
  {
    title: 'Patient Management',
    category: 'Core',
    description: 'Complete patient profiles with documents, history, and timeline',
    details: 'Unified patient records with complete medical history, document management, timeline view, and full audit trail for compliance. Store unlimited patient documents with version control.',
    benefits: [
      'Unified patient profiles',
      'Document management',
      'Complete history',
      'Audit trails'
    ],
    icon: Users,
    color: 'from-blue-50 to-cyan-50'
  },
  {
    title: 'Appointments',
    category: 'Scheduling',
    description: 'Smart scheduling with automated reminders and conflict detection',
    details: 'Intelligent appointment system with auto-reminders, conflict prevention, multi-doctor scheduling, and patient self-booking portal. Reduce no-shows by 40%.',
    benefits: [
      'Auto-reminders',
      'Conflict detection',
      'Multi-doctor booking',
      'Patient portal'
    ],
    icon: Calendar,
    color: 'from-purple-50 to-pink-50'
  },
  {
    title: 'Token Queue',
    category: 'Operations',
    description: 'Real-time appointment tracking with color-coded priorities',
    details: 'Live queue management with priority sorting, status updates, doctor assignment, and wait time estimation. Manage clinic flow efficiently.',
    benefits: [
      'Real-time tracking',
      'Priority sorting',
      'Status updates',
      'Wait time display'
    ],
    icon: Zap,
    color: 'from-amber-50 to-orange-50'
  },
  {
    title: 'EMR',
    category: 'Medical',
    description: 'Structured electronic medical records with templated workflows',
    details: 'Comprehensive EMR system with clinical templates, structured data entry, and one-click PDF generation. Comply with all healthcare regulations.',
    benefits: [
      'Clinical templates',
      'Structured entry',
      'PDF generation',
      'HIPAA compliant'
    ],
    icon: FileText,
    color: 'from-green-50 to-teal-50'
  },
  {
    title: 'Vitals Tracking',
    category: 'Medical',
    description: 'Append-only vital signs with historical trending and alerts',
    details: 'Secure vital sign recording with historical trends, automated alerts for abnormal readings, and graphical analysis. Never miss critical changes.',
    benefits: [
      'Secure recording',
      'Trend analysis',
      'Auto-alerts',
      'Graphical display'
    ],
    icon: Activity,
    color: 'from-red-50 to-rose-50'
  },
  {
    title: 'Consultation',
    category: 'Medical',
    description: 'Complete documentation with clinical suggestions and quick picks',
    details: 'Full consultation notes with AI-powered clinical suggestions, prescription quick picks, and diagnosis templates. Speed up documentation by 60%.',
    benefits: [
      'AI suggestions',
      'Quick picks',
      'Templates',
      'Fast notes'
    ],
    icon: MessageSquare,
    color: 'from-indigo-50 to-blue-50'
  },
  {
    title: 'Pharmacy',
    category: 'Operations',
    description: 'Complete pharmacy suite with FEFO inventory and GST billing',
    details: 'Full pharmacy operations including FEFO inventory management, batch tracking, GST billing, and supplier management. Automate pharmacy completely.',
    benefits: [
      'FEFO tracking',
      'Batch management',
      'GST billing',
      'Supplier integration'
    ],
    icon: Pill,
    color: 'from-fuchsia-50 to-purple-50'
  },
  {
    title: 'Reports',
    category: 'Analytics',
    description: 'Real-time analytics, dashboards, and custom report generation',
    details: 'Comprehensive analytics dashboard with KPIs, custom report builder, export to Excel, and scheduled reports. Make data-driven decisions.',
    benefits: [
      'Real-time KPIs',
      'Custom reports',
      'Excel export',
      'Scheduled delivery'
    ],
    icon: BarChart3,
    color: 'from-lime-50 to-green-50'
  },
  {
    title: 'Doctor Scheduling',
    category: 'Scheduling',
    description: 'Template-based availability with leaves and shift management',
    details: 'Advanced scheduling with availability templates, leave management, shift planning, and slot allocation. Optimize doctor utilization by 35%.',
    benefits: [
      'Availability templates',
      'Leave tracking',
      'Shift planning',
      'Slot allocation'
    ],
    icon: Clock,
    color: 'from-cyan-50 to-blue-50'
  },
  {
    title: 'Role-Based Access',
    category: 'Security',
    description: '165+ granular permissions with audit logs for compliance',
    details: '165+ granular permissions, custom roles, audit logs, activity tracking, and compliance reporting. Enterprise-grade security.',
    benefits: [
      '165+ permissions',
      'Custom roles',
      'Audit logs',
      'Compliance ready'
    ],
    icon: Shield,
    color: 'from-slate-50 to-gray-50'
  },
  {
    title: 'Multi-Tenant',
    category: 'Enterprise',
    description: 'Database-level isolation with complete data privacy',
    details: 'Enterprise-grade multi-tenancy with database-level isolation, data encryption, and complete privacy. Scale to unlimited clinics.',
    benefits: [
      'Database isolation',
      'Encryption',
      'Data privacy',
      'Unlimited scale'
    ],
    icon: Lock,
    color: 'from-violet-50 to-purple-50'
  },
  {
    title: 'Multi-Language',
    category: 'Localization',
    description: 'English, Tamil, and Urdu (RTL) with full localization',
    details: 'Full support for English, Tamil, and Urdu with right-to-left rendering for perfect regional experience. Reach all markets.',
    benefits: [
      'English support',
      'Tamil support',
      'Urdu support',
      'RTL rendering'
    ],
    icon: Globe,
    color: 'from-orange-50 to-amber-50'
  }
]

const categories = ['All', 'Core', 'Medical', 'Operations', 'Scheduling', 'Analytics', 'Security', 'Enterprise', 'Localization']

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

export default function FeaturesSection() {
  const [selectedFeature, setSelectedFeature] = useState<typeof FEATURES[0] | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredFeatures = selectedCategory === 'All'
    ? FEATURES
    : FEATURES.filter(f => f.category === selectedCategory)

  return (
    <section className="py-20 sm:py-32 md:py-40 bg-gradient-to-b from-white via-[#F0FDF4] to-white overflow-hidden relative">
      {/* Background animated elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 sm:-top-40 -right-32 sm:-right-40 w-72 h-72 sm:w-96 sm:h-96 bg-[#16A34A]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 sm:-bottom-32 -left-24 sm:-left-32 w-64 h-64 sm:w-80 sm:h-80 bg-[#10B981]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] border border-[#A7F3D0] mb-6 shadow-sm"
          >
            <Sparkles size={16} className="text-[#16A34A]" />
            <span className="text-xs sm:text-sm font-semibold text-[#16A34A]">12 Powerful Modules</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] mb-4 sm:mb-6 leading-tight">
            Everything You Need
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#6B7280] font-light max-w-3xl mx-auto px-2">
            Complete clinic management from patient intake to billing. All integrated. All seamless. Enterprise-grade security.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-14 sm:mb-20 px-2"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 shadow-sm ${
                selectedCategory === category
                  ? 'bg-[#16A34A] text-white shadow-lg shadow-[#16A34A]/30'
                  : 'bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-[#16A34A]/30 hover:text-[#111827] hover:shadow-md'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Features Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 px-1"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
          {filteredFeatures.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.button
                key={feature.title}
                variants={itemVariants}
                onClick={() => setSelectedFeature(feature)}
                className="group relative text-left h-full focus:outline-none"
              >
                  {/* Animated background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

                  {/* Card */}
                  <div className="relative h-full bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border border-[#E5E7EB] group-hover:border-[#16A34A]/40 shadow-md sm:shadow-lg group-hover:shadow-xl sm:group-hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden">
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#16A34A] to-[#10B981] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                    {/* Category badge */}
                    <motion.div className="inline-block mb-4 w-fit">
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] text-xs font-bold text-[#16A34A] uppercase tracking-wider">
                        {feature.category}
                      </span>
                    </motion.div>

                    {/* Icon with background */}
                    <motion.div
                      className={`mb-6 h-20 w-20 flex items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} group-hover:shadow-lg transition-all duration-300`}
                      whileHover={{ scale: 1.2, rotate: 12 }}
                    >
                      <Icon size={40} className="text-[#16A34A] group-hover:text-[#10B981] transition-colors" />
                    </motion.div>

                    {/* Title and Description */}
                    <h3 className="text-2xl font-bold text-[#111827] mb-2 group-hover:text-[#16A34A] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[#6B7280] font-light leading-relaxed flex-grow mb-6">
                      {feature.description}
                    </p>

                    {/* Benefits preview */}
                    <div className="space-y-2 mb-6 pb-6 border-b border-[#E5E7EB] group-hover:border-[#16A34A]/20 transition-colors">
                      {feature.benefits.slice(0, 2).map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-[#6B7280]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <motion.div
                      className="flex items-center text-[#16A34A] text-sm font-bold gap-2 group-hover:gap-3 transition-all opacity-0 group-hover:opacity-100"
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ x: 4 }}
                    >
                      <span>Learn more</span>
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight size={16} />
                      </motion.div>
                    </motion.div>
                  </div>
              </motion.button>
            )
          })}
          </motion.div>
        </AnimatePresence>

        {/* No results message */}
        {filteredFeatures.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-[#6B7280] text-lg">No features in this category yet</p>
          </motion.div>
        )}
      </div>

      {/* Feature Detail Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFeature(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden"
            >
              {/* Header with gradient */}
              <div className={`bg-gradient-to-br ${selectedFeature.color} p-8 sm:p-12 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-[#16A34A]/10 to-transparent" />

                <button
                  onClick={() => setSelectedFeature(null)}
                  className="absolute top-6 right-6 p-2 hover:bg-white/20 rounded-full transition-colors z-10"
                >
                  <X size={24} className="text-[#111827]" />
                </button>

                <div className="relative flex items-center gap-6">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                    {selectedFeature && <selectedFeature.icon size={40} className="text-[#16A34A]" />}
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/30 text-xs font-bold text-[#111827] mb-2 uppercase tracking-wider">
                      {selectedFeature.category}
                    </span>
                    <h2 className="text-4xl font-bold text-[#111827]">{selectedFeature.title}</h2>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 sm:p-12">
                <p className="text-[#6B7280] leading-relaxed text-lg mb-8">
                  {selectedFeature.details}
                </p>

                {/* Benefits grid */}
                <div className="mb-8">
                  <h3 className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4">Key Benefits</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedFeature.benefits.map((benefit, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] flex items-center justify-center flex-shrink-0">
                          <div className="w-2 h-2 bg-[#16A34A] rounded-full" />
                        </div>
                        <span className="text-[#6B7280] font-medium">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedFeature(null)}
                    className="btn-primary flex-1"
                  >
                    Close
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary flex-1"
                  >
                    Learn More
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
