'use client'

import { motion } from 'framer-motion'
import { AlertCircle, FileText, Clock, Zap, TrendingDown, Users } from 'lucide-react'

const PROBLEMS = [
  {
    icon: AlertCircle,
    title: 'Fragmented Systems',
    description: 'Multiple disconnected tools forcing staff to switch between systems, losing critical data in the process',
    impact: '40% more errors'
  },
  {
    icon: FileText,
    title: 'Paper-Based Workflows',
    description: 'Relying on printed prescriptions and handwritten notes leads to lost information and compliance issues',
    impact: '3 hours wasted daily'
  },
  {
    icon: Clock,
    title: 'Manual Scheduling',
    description: 'Spreadsheets and phone calls for appointments create conflicts, no-shows, and inefficient doctor utilization',
    impact: '30% no-show rate'
  },
  {
    icon: Zap,
    title: 'Inventory Chaos',
    description: 'No real-time tracking of medicines, expiry dates, and stock levels leading to wastage and stockouts',
    impact: '₹50K+ lost yearly'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2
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

export default function ProblemSection() {
  return (
    <section className="py-32 sm:py-40 bg-gradient-to-b from-red-50/30 to-white overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-100/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-orange-100/20 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 border border-red-300 mb-6"
          >
            <AlertCircle size={18} className="text-red-600" />
            <span className="text-sm font-semibold text-red-700">The Reality Today</span>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl font-bold text-[#111827] mb-6 leading-tight">
            Clinics Face <span className="text-red-600">Real Challenges</span>
          </h2>
          <p className="text-xl text-[#6B7280] font-light max-w-3xl mx-auto">
            Healthcare providers waste time juggling disconnected systems, manual processes, and paper workflows. The result? Inefficiency, errors, and lost opportunities.
          </p>
        </motion.div>

        {/* Problems Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px 0px -100px 0px" }}
        >
          {PROBLEMS.map((problem, idx) => {
            const Icon = problem.icon
            return (
              <motion.div
                key={problem.title}
                variants={itemVariants}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl p-8 border border-red-100 hover:border-red-300 transition-all duration-300 h-full shadow-sm hover:shadow-lg">
                  {/* Red accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-2xl" />

                  {/* Icon container */}
                  <motion.div
                    className="mb-6 h-16 w-16 flex items-center justify-center rounded-2xl bg-red-50 group-hover:bg-red-100 transition-colors"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                  >
                    <Icon size={32} className="text-red-600" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-[#111827] mb-3 group-hover:text-red-600 transition-colors">
                    {problem.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed mb-6 font-light">
                    {problem.description}
                  </p>

                  {/* Impact badge */}
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 group-hover:bg-red-100 transition-colors">
                    <TrendingDown size={18} className="text-red-600" />
                    <span className="font-semibold text-red-700 text-sm">{problem.impact}</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 sm:p-12 border border-red-200"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Users size={24} className="text-red-600" />
            <span className="text-lg font-semibold text-red-700">Don't let inefficiency hold you back</span>
          </div>
          <p className="text-[#6B7280] text-lg mb-6 max-w-2xl mx-auto">
            AlbinoLabs solves all these challenges with a unified, modern platform built for clinics. See the difference today.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const featuresSection = document.getElementById('features')
              featuresSection?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-primary"
          >
            Explore All Features
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
