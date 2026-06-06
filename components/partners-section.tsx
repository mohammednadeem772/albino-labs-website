'use client'

import { motion } from 'framer-motion'
import { Building2, Users2, Pill, Hospital } from 'lucide-react'

const CLINIC_TYPES = [
  {
    name: 'Solo Practices',
    description: 'Single-doctor clinics',
    icon: Building2,
    color: 'from-blue-50 to-cyan-50'
  },
  {
    name: 'Group Practices',
    description: 'Multi-doctor clinics',
    icon: Users2,
    color: 'from-green-50 to-emerald-50'
  },
  {
    name: 'Specialty Clinics',
    description: 'Focused care clinics',
    icon: Hospital,
    color: 'from-purple-50 to-pink-50'
  },
  {
    name: 'With Pharmacy',
    description: 'Integrated dispensing',
    icon: Pill,
    color: 'from-orange-50 to-amber-50'
  },
]

export default function PartnersSection() {
  return (
    <section className="py-16 sm:py-24 bg-white border-y border-[#E5E7EB] overflow-hidden">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider mb-4">Designed For</p>
          <h2 className="heading-section mb-6">Clinics of All Types</h2>
          <p className="body-lg max-w-3xl mx-auto text-[#6B7280]">
            Whether you're a solo practitioner or running a multi-location network, AlbinoLabs scales to your clinic's needs
          </p>
        </motion.div>

        {/* Clinic Types Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          {CLINIC_TYPES.map((type, idx) => {
            const Icon = type.icon
            return (
              <motion.div
                key={type.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className={`bg-gradient-to-br ${type.color} rounded-2xl p-8 border border-[#E5E7EB] hover:border-[#16A34A]/30 shadow-md hover:shadow-xl transition-all h-full flex flex-col items-center justify-center text-center`}>
                  <motion.div
                    className="mb-6 p-4 rounded-xl bg-white shadow-md group-hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.15, rotate: 8 }}
                  >
                    <Icon size={32} className="text-[#16A34A]" />
                  </motion.div>
                  <h3 className="heading-card mb-2">{type.name}</h3>
                  <p className="text-sm text-[#6B7280]">{type.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] rounded-2xl p-8 sm:p-12 border border-[#A7F3D0] shadow-md"
        >
          <p className="text-lg sm:text-xl font-semibold text-[#111827] mb-3">
            Your clinic, reimagined
          </p>
          <p className="text-[#6B7280] mb-6 text-base">
            500+ clinics across India trust AlbinoLabs to run their operations
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            See How We Work
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
