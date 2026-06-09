'use client'

import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export default function ArchitectureSection() {
  return (
    <section className="py-20 sm:py-28 bg-surface-alt">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="heading-section mb-4">Enterprise Architecture</h2>
          <p className="text-lg text-muted font-light">Secure. Isolated. Compliant.</p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="card text-center mb-6 bg-gradient-to-br from-primary-light to-blue-100"
          >
            <p className="text-2xl font-bold text-primary">Root</p>
            <p className="text-sm text-muted mt-2 font-light">Platform Administrator</p>
          </motion.div>

          <div className="flex justify-center mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-primary to-primary-end" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="card text-center mb-6 bg-gradient-to-br from-primary-lighter to-primary-light"
          >
            <p className="text-2xl font-bold text-primary-end">Client</p>
            <p className="text-sm text-muted mt-2 font-light">Business Customer</p>
          </motion.div>

          <div className="flex justify-center mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-primary-end to-primary" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ y: -4 }}
            className="card text-center mb-6 bg-gradient-to-br from-primary-light to-primary-lighter"
          >
            <p className="text-2xl font-bold text-primary">Company</p>
            <p className="text-sm text-muted mt-2 font-light">Clinic / Branch</p>
          </motion.div>

          <div className="flex justify-center mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-primary to-primary-end" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ y: -4 }}
            className="card text-center bg-gradient-to-br from-primary-lighter to-primary-light"
          >
            <p className="text-2xl font-bold text-primary-end">Users & Data</p>
            <p className="text-sm text-muted mt-2 font-light">Complete Isolation by Company</p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center text-muted mt-12 max-w-xl mx-auto font-light"
          >
            Every record is scoped by company. Tenant isolation is enforced at the database layer for complete data privacy and healthcare compliance.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
