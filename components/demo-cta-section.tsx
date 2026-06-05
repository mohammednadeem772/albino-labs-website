'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

export default function DemoCTASection() {
  const { setIsBookDemoOpen, setIsVideoOpen } = useModals()

  return (
    <>
      <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-[#F8FAFC] to-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-block mb-8 w-full text-center"
            >
              <span className="text-sm font-semibold text-[#16A34A] uppercase tracking-wider">Live Demo</span>
            </motion.div>

            <div className="text-center mb-12">
              <h2 className="text-5xl sm:text-6xl font-bold text-[#111827] mb-6 leading-tight">
                See It In Action
              </h2>
              <p className="text-xl text-[#6B7280] font-light max-w-2xl mx-auto mb-2">
                Watch how AlbinoLabs transforms healthcare operations with a live product demo
              </p>
              <p className="text-lg text-[#16A34A] font-medium">
                See real workflows from top clinics already using AlbinoLabs
              </p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookDemoOpen(true)}
                className="btn-primary px-8 py-4 text-lg inline-flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
              >
                <span>Schedule Live Demo</span>
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <ArrowRight size={20} />
                </motion.span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsVideoOpen(true)}
                className="btn-secondary px-8 py-4 text-lg inline-flex items-center justify-center gap-3 shadow-md hover:shadow-lg"
              >
                <Play size={20} />
                <span>Watch 2-min Video</span>
              </motion.button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl p-8 sm:p-12 border border-[#E5E7EB] shadow-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {[
                  {
                    title: '30 Minutes',
                    description: 'Personalized walkthrough of your use case'
                  },
                  {
                    title: 'No Setup Required',
                    description: 'See live demo without any installation'
                  },
                  {
                    title: '1:1 Expert',
                    description: 'Direct interaction with AlbinoLabs team'
                  }
                ].map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold text-[#16A34A] mb-2">✓</div>
                    <h3 className="font-bold text-[#111827] mb-2">{item.title}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Bottom Text */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center mt-12"
            >
              <p className="text-[#6B7280] text-lg">
                Used by <span className="font-bold text-[#111827]">500+ clinics</span> and trusted by healthcare providers across India
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </>
  )
}
