'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

export default function FinalCTASection() {
  const { setIsBookDemoOpen } = useModals()

  return (
    <section className="py-20 sm:py-28 bg-[#16A34A] text-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">Ready to modernize your clinic?</h2>
          <p className="text-lg mb-10 font-light leading-relaxed">
            Join 500+ healthcare providers using AlbinoLabs. Start free for 30 days—no credit card required.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookDemoOpen(true)}
              className="px-8 py-3 bg-white text-[#16A34A] rounded-lg font-medium hover:bg-gray-100 transition-all inline-flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl"
            >
              Book a Demo
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                <ArrowRight size={18} />
              </motion.span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsBookDemoOpen(true)}
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white/10 transition-all shadow-md hover:shadow-lg"
            >
              Start Free Trial
            </motion.button>
          </motion.div>

          <p className="text-sm font-light opacity-90">
            No credit card required • 30-day free trial • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  )
}
