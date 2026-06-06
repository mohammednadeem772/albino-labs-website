'use client'

import { motion } from 'framer-motion'
import { BENEFITS } from '@/lib/constants'
import { CheckCircle2, Zap, Shield, Headphones, Globe, BarChart3, Users } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

const BENEFIT_ICONS = [
  CheckCircle2,
  Zap,
  Shield,
  Headphones,
  Globe,
  BarChart3
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0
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

export default function BenefitsSection() {
  const { setIsBookDemoOpen } = useModals()

  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-[#FAFBFF] to-white overflow-hidden">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block mb-6"
          >
            <span className="text-sm font-semibold text-[#16A34A] uppercase tracking-wider">Why Choose AlbinoLabs</span>
          </motion.div>
          <h2 className="heading-section mb-6">
            Measurable Impact. Real Results.
          </h2>
          <p className="body-lg max-w-3xl mx-auto text-[#6B7280]">
            From reducing paperwork to improving patient outcomes, AlbinoLabs delivers healthcare-specific solutions that clinics actually need.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          {BENEFITS.map((benefit, idx) => {
            const Icon = BENEFIT_ICONS[idx] || CheckCircle2
            const colors = [
              'from-[#ECFDF5] to-[#D1FAE5]',
              'from-[#FEF3C7] to-[#FDE68A]',
              'from-[#DBEAFE] to-[#BFDBFE]',
              'from-[#FCE7F3] to-[#FBCFE8]',
              'from-[#E8D5FF] to-[#DDD6FE]',
              'from-[#E0FDF4] to-[#CCFBF1]'
            ]
            const bgColor = colors[idx % colors.length]

            return (
              <motion.div
                key={benefit.title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative"
              >
                {/* Animated background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${bgColor} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />

                <div className="relative bg-white rounded-2xl p-8 border border-[#E5E7EB] group-hover:border-[#16A34A]/20 shadow-sm group-hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                  {/* Icon Container */}
                  <motion.div
                    className={`mb-6 h-14 w-14 flex items-center justify-center rounded-xl bg-gradient-to-br ${bgColor} group-hover:shadow-md transition-all`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Icon size={28} className="text-[#16A34A] group-hover:text-[#10B981] transition-colors" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-[#111827] mb-3 group-hover:text-[#16A34A] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-[#6B7280] font-light leading-relaxed flex-grow">
                    {benefit.description}
                  </p>

                  {/* Bottom accent */}
                  <div className="mt-6 pt-6 border-t border-[#E5E7EB] group-hover:border-[#16A34A]/20 transition-colors">
                    <div className="flex items-center text-[#16A34A] text-sm font-semibold gap-2">
                      <div className="w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center">
                        <div className="w-2 h-2 bg-[#16A34A] rounded-full" />
                      </div>
                      <span>Trusted by top clinics</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Healthcare Impact Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-24 mb-16"
        >
          {[
            { metric: '67%', label: 'Faster operations', icon: Zap },
            { metric: '2M+', label: 'Patients managed', icon: Users },
            { metric: '99.9%', label: 'Uptime SLA', icon: Shield },
            { metric: '24/7', label: 'Expert support', icon: Headphones }
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                className="text-center p-6 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] transition-colors"
              >
                <div className="flex justify-center mb-3">
                  <Icon size={32} className="text-[#16A34A]" />
                </div>
                <div className="text-3xl font-bold text-[#16A34A] mb-1">{item.metric}</div>
                <div className="text-sm text-[#6B7280]">{item.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <p className="text-[#6B7280] text-lg mb-6">
            Ready to see how AlbinoLabs can transform your clinic?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsBookDemoOpen(true)}
            className="btn-primary inline-flex items-center gap-2"
          >
            Start Your Free Trial
            <span>→</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
