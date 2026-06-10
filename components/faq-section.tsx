'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, HelpCircle } from 'lucide-react'
import { FAQS } from '@/lib/constants'
import { useModals } from '@/context/ModalContext'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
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

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const { setIsContactOpen, setIsBookDemoOpen } = useModals()

  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-surface-alt to-white overflow-hidden">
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
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Frequently Asked Questions</span>
          </motion.div>
          <h2 className="heading-section mb-6">
            Questions? We&apos;ve Got Answers
          </h2>
          <p className="body-lg max-w-3xl mx-auto text-muted">
            Everything you need to know about implementing AlbinoLabs at your clinic
          </p>
        </motion.div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          >
            {FAQS.map((faq, idx) => (
              <motion.div
                key={faq.q}
                variants={itemVariants}
                className="group"
              >
                <motion.button
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  whileHover={{ scale: 1.02 }}
                  className="w-full text-left"
                >
                  <div
                    className={`relative rounded-xl border transition-all duration-300 overflow-hidden ${
                      openIdx === idx
                        ? 'border-primary/50 bg-gradient-to-br from-primary-light to-white shadow-lg'
                        : 'border-border bg-white shadow-sm hover:shadow-md hover:border-primary/30'
                    }`}
                  >
                    {/* Animated background */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 transition-opacity duration-300 ${
                        openIdx === idx ? 'opacity-100' : ''
                      }`}
                    />

                    <div className="relative p-6 sm:p-8 flex justify-between items-start gap-4">
                      <div className="flex items-start gap-4 flex-grow">
                        {/* Icon */}
                        <motion.div
                          className="flex-shrink-0 mt-1"
                          animate={{ rotate: openIdx === idx ? 0 : 0 }}
                        >
                          <HelpCircle
                            size={24}
                            className={`transition-colors ${
                              openIdx === idx ? 'text-primary' : 'text-subtle'
                            }`}
                          />
                        </motion.div>

                        {/* Question */}
                        <h3
                          className={`heading-card text-lg transition-colors ${
                            openIdx === idx ? 'text-primary' : 'text-dark'
                          }`}
                        >
                          {faq.q}
                        </h3>
                      </div>

                      {/* Toggle Icon */}
                      <motion.div
                        animate={{ rotate: openIdx === idx ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex-shrink-0"
                      >
                        <Plus
                          size={24}
                          className={`transition-colors ${
                            openIdx === idx ? 'text-primary' : 'text-subtle'
                          }`}
                        />
                      </motion.div>
                    </div>
                  </div>
                </motion.button>

                {/* Answer */}
                <AnimatePresence>
                  {openIdx === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="px-6 sm:px-8 pb-6 sm:pb-8 text-muted leading-relaxed font-light text-base sm:text-lg border-t border-border mt-0"
                      >
                        {faq.a}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary-light to-primary-lighter rounded-2xl p-8 sm:p-12 border border-primary-lighter">
            <h3 className="heading-subsection mb-4">Still have questions?</h3>
            <p className="body-lg text-muted mb-6">
              Our support team is here to help. Reach out to us anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsContactOpen(true)}
                className="btn-primary"
              >
                Contact Support
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookDemoOpen(true)}
                className="btn-secondary"
              >
                Book a Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
