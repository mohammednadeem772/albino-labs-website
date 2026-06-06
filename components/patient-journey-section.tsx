'use client'

import { motion } from 'framer-motion'
import { UserPlus, Calendar, Thermometer, Stethoscope, Pill, Package, CheckCircle2, ArrowRight, Zap, Clock, Star } from 'lucide-react'

const JOURNEY_STEPS = [
  {
    title: 'Patient Registration',
    description: 'Quick patient onboarding with health history',
    details: 'Seamless registration with pre-filled medical history, emergency contacts, and insurance details.',
    icon: UserPlus,
    color: 'from-blue-50 to-cyan-50',
    bgColor: 'bg-blue-100'
  },
  {
    title: 'Appointment Booking',
    description: 'Smart scheduling with doctor availability',
    details: 'Real-time doctor availability, instant confirmations, and automated reminders.',
    icon: Calendar,
    color: 'from-purple-50 to-pink-50',
    bgColor: 'bg-purple-100'
  },
  {
    title: 'Check-In & Vitals',
    description: 'Real-time vitals capture with alerts',
    details: 'Automated vital sign capture with instant health alerts and trend analysis.',
    icon: Thermometer,
    color: 'from-orange-50 to-amber-50',
    bgColor: 'bg-orange-100'
  },
  {
    title: 'Consultation',
    description: 'Complete consultation with EMR notes',
    details: 'AI-assisted notes, clinical templates, and instant prescription generation.',
    icon: Stethoscope,
    color: 'from-rose-50 to-pink-50',
    bgColor: 'bg-rose-100'
  },
  {
    title: 'Prescription',
    description: 'One-click digital prescription generation',
    details: 'Digital prescriptions with medicine interactions check and pharmacy links.',
    icon: Pill,
    color: 'from-blue-50 to-indigo-50',
    bgColor: 'bg-blue-100'
  },
  {
    title: 'Pharmacy Dispensing',
    description: 'Inventory-linked dispensing & billing',
    details: 'Automated inventory management, batch tracking, and digital billing.',
    icon: Package,
    color: 'from-violet-50 to-purple-50',
    bgColor: 'bg-violet-100'
  },
  {
    title: 'Follow-Up',
    description: 'Automated follow-up scheduling',
    details: 'Smart follow-up reminders, automated scheduling, and health tracking.',
    icon: CheckCircle2,
    color: 'from-green-50 to-emerald-50',
    bgColor: 'bg-green-100'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2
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

export default function PatientJourneySection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-b from-white via-[#FAFBFF] to-white overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 sm:-top-40 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-[#16A34A]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 sm:-bottom-32 left-0 w-64 h-64 sm:w-80 sm:h-80 bg-[#10B981]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block mb-4 sm:mb-6"
          >
            <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider px-3 py-1.5 bg-[#ECFDF5] rounded-full inline-flex items-center gap-2">
              <CheckCircle2 size={16} />
              Complete Workflow
            </span>
          </motion.div>
          <h2 className="heading-section mb-4 sm:mb-6">
            Seamless Patient <span className="bg-gradient-to-r from-[#16A34A] to-[#10B981] bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="body-base max-w-3xl mx-auto px-2 text-[#6B7280]">
            Every step optimized for speed, accuracy, and patient satisfaction. From first contact to follow-up care.
          </p>
        </motion.div>

        {/* Desktop Grid View (3 columns) */}
        <div className="hidden md:block mb-12">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {JOURNEY_STEPS.map((step, idx) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.title}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <div className="relative h-full bg-white rounded-2xl p-6 md:p-8 border border-[#E5E7EB] hover:border-[#16A34A]/30 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#16A34A] to-[#10B981] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                    {/* Step number */}
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br from-[#16A34A]/10 to-[#10B981]/10 flex items-center justify-center text-xs font-bold text-[#16A34A]">
                      {String(idx + 1).padStart(2, '0')}
                    </div>

                    {/* Icon container */}
                    <motion.div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 group-hover:shadow-lg transition-all duration-300`}
                      whileHover={{ scale: 1.15, rotate: 12 }}
                    >
                      <Icon size={32} className="text-[#16A34A]" />
                    </motion.div>

                    {/* Content */}
                    <h3 className="heading-card mb-2 group-hover:text-[#16A34A] transition-colors">
                      {step.title}
                    </h3>
                    <p className="body-sm text-[#6B7280] mb-4">
                      {step.description}
                    </p>
                    <p className="text-[#6B7280] text-xs leading-relaxed mb-4 pb-4 border-b border-[#E5E7EB] group-hover:border-[#16A34A]/20 transition-colors">
                      {step.details}
                    </p>

                    {/* CTA */}
                    <motion.div
                      className="flex items-center text-[#16A34A] text-xs font-bold gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ x: 4 }}
                    >
                      <span>Learn more</span>
                      <ArrowRight size={14} />
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Mobile/Tablet Timeline View */}
        <div className="md:hidden space-y-4 sm:space-y-6 mb-12">
          {JOURNEY_STEPS.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-3 sm:gap-4 group"
              >
                {/* Timeline connector */}
                <div className="flex flex-col items-center flex-shrink-0">
                  {/* Dot */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className={`w-12 sm:w-14 h-12 sm:h-14 rounded-full flex items-center justify-center bg-gradient-to-br ${step.color} border-2 border-white shadow-md group-hover:shadow-lg transition-all`}
                  >
                    <Icon size={24} className="sm:w-7 sm:h-7 text-[#16A34A]" />
                  </motion.div>
                  {/* Connecting line */}
                  {idx < JOURNEY_STEPS.length - 1 && (
                    <div className="w-1 h-14 sm:h-20 bg-gradient-to-b from-[#16A34A]/50 to-transparent mt-2" />
                  )}
                </div>

                {/* Content card */}
                <div className="flex-grow pb-4 sm:pb-6 pt-1 sm:pt-2">
                  <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#E5E7EB] hover:border-[#16A34A]/30 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-bold text-[#111827] text-base sm:text-lg">
                        {step.title}
                      </h3>
                      <span className="text-xs font-bold text-[#16A34A] bg-[#ECFDF5] px-2 py-1 rounded-full flex-shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-[#6B7280] text-xs sm:text-sm mb-2 leading-relaxed">
                      {step.description}
                    </p>
                    <p className="text-[#9CA3AF] text-xs leading-relaxed">
                      {step.details}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Benefits Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
        >
          {[
            { label: '7-Step Workflow', value: 'Optimized', icon: Zap },
            { label: 'Average Time', value: '< 15 mins', icon: Clock },
            { label: 'Patient Satisfaction', value: '98%', icon: Star }
          ].map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] border border-[#A7F3D0]/50 shadow-sm"
              >
                <div className="flex justify-center mb-3">
                  <Icon size={32} className="text-[#16A34A]" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-[#16A34A] mb-1">{stat.value}</div>
                <div className="text-sm text-[#6B7280]">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 border border-[#A7F3D0] shadow-md"
        >
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#111827] mb-3 sm:mb-4">
            Ready to streamline your clinic workflow?
          </h3>
          <p className="text-[#6B7280] mb-6 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Experience the complete patient journey optimized for speed and care quality
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            Start Free Trial
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
