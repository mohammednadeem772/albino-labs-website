'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Zap, Users } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

const BENEFITS = [
  { icon: CheckCircle2, text: '30-day free trial, no credit card' },
  { icon: Users, text: 'Trusted by 500+ clinics nationwide' },
  { icon: Zap, text: 'Get started in under 1 hour' }
]

export default function FinalCTASection() {
  const { setIsBookDemoOpen } = useModals()

  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-br from-primary via-primary-hover to-primary-end text-white overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-6 sm:mb-8"
          >
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">Get Started Today</span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight"
          >
            Ready to Transform Your Clinic Operations?
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl font-light mb-8 sm:mb-10 leading-relaxed text-white/90"
          >
            Join 500+ healthcare providers who&apos;ve already streamlined their operations, reduced admin work by 67%, and improved patient satisfaction by 45%.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-10 sm:mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookDemoOpen(true)}
              className="px-8 sm:px-10 py-4 sm:py-5 bg-white text-primary rounded-lg sm:rounded-xl font-bold hover:bg-gray-100 transition-all inline-flex items-center justify-center gap-2 group shadow-xl hover:shadow-2xl text-base sm:text-lg"
            >
              Start Free Trial
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ArrowRight size={20} />
              </motion.span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookDemoOpen(true)}
              className="px-8 sm:px-10 py-4 sm:py-5 border-2 border-white text-white rounded-lg sm:rounded-xl font-bold hover:bg-white/10 transition-all shadow-lg hover:shadow-xl text-base sm:text-lg"
            >
              Schedule Demo
            </motion.button>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="space-y-3 mb-8"
          >
            {BENEFITS.map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                  className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20 mr-3 mb-3"
                >
                  <Icon size={18} className="text-yellow-300" />
                  <span className="text-sm sm:text-base font-medium">{benefit.text}</span>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Footer note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-xs sm:text-sm font-light opacity-80"
          >
            Questions? <a href="#faq" className="underline hover:text-gray-100 transition-colors">Check our FAQ</a> or <a href="#" className="underline hover:text-gray-100 transition-colors">contact our team</a>
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
