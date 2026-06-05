'use client'

import { motion } from 'framer-motion'

export default function SolutionSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#16A34A] text-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-white">The Solution</h2>
          <p className="text-xl leading-relaxed font-light">
            One unified platform. One workflow. One source of truth. AlbinoLabs brings all aspects of clinic management together—patient care, appointments, records, pharmacy, inventory, and scheduling—into a single system that your team actually wants to use.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
