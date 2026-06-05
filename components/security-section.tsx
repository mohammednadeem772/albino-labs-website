'use client'

import { motion } from 'framer-motion'
import { Shield, Lock, Eye, Radio } from 'lucide-react'

const SECURITY_FEATURES = [
  { icon: Shield, title: 'JWT Authentication', desc: 'Token-based secure authentication with refresh tokens' },
  { icon: Eye, title: 'Role-Based Access', desc: '165+ permissions across 12 system roles' },
  { icon: Lock, title: 'Tenant Isolation', desc: 'Database-level isolation per clinic/company' },
  { icon: Radio, title: 'Encrypted Credentials', desc: 'AES-256-GCM encryption for all secrets' }
]

export default function SecuritySection() {
  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="heading-section mb-4">Security & Compliance</h2>
          <p className="text-lg text-[#6B7280] font-light">Enterprise-grade security with healthcare compliance</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SECURITY_FEATURES.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="card text-center group"
              >
                <div className="mb-4 inline-block p-3 bg-[#ECFDF5] rounded-lg group-hover:bg-[#D1FAE5] transition-colors">
                  <Icon className="text-[#16A34A]" size={24} />
                </div>
                <h3 className="heading-card mb-2">{feature.title}</h3>
                <p className="text-[#6B7280] text-sm font-light">{feature.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
