'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Users, Building2, Zap, Award } from 'lucide-react'

const STATS = [
  {
    icon: Building2,
    value: 500,
    suffix: '+',
    label: 'Active Clinics',
    color: 'from-green-50 to-emerald-50',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Users,
    value: 50,
    suffix: 'K+',
    label: 'Patients Managed',
    color: 'from-blue-50 to-cyan-50',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    value: 99.9,
    suffix: '%',
    label: 'Uptime SLA',
    color: 'from-amber-50 to-orange-50',
    gradient: 'from-amber-500 to-orange-500'
  },
  {
    icon: Award,
    value: 165,
    suffix: '+',
    label: 'Security Permissions',
    color: 'from-purple-50 to-violet-50',
    gradient: 'from-purple-500 to-violet-500'
  }
]

function CountUpNumber({ value, suffix, duration = 2 }: { value: number; suffix: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0)
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      setDisplayValue(Math.floor(progress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [isVisible, value, duration])

  return (
    <div ref={ref} className="text-5xl sm:text-6xl md:text-7xl font-bold text-[#16A34A] font-mono">
      {displayValue}
      <span className="text-3xl sm:text-4xl">{suffix}</span>
    </div>
  )
}

export default function StatisticsSection() {
  return (
    <section className="py-20 sm:py-28 md:py-40 bg-white overflow-hidden relative">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#16A34A]/3 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 sm:mb-20 md:mb-24"
        >
          <h2 className="heading-section mb-6 sm:mb-8 px-2">
            Trusted by Healthcare Leaders
          </h2>
          <p className="body-lg max-w-3xl mx-auto px-4 text-[#6B7280]">
            The numbers behind our success. Growing daily with hospitals and clinics across India.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-16">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center"
              >
                {/* Icon container */}
                <motion.div
                  className={`mb-8 inline-flex h-20 w-20 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} shadow-md`}
                  whileHover={{ scale: 1.1, rotate: 8 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Icon size={40} className="text-[#16A34A]" />
                </motion.div>

                {/* Count */}
                <CountUpNumber value={stat.value} suffix={stat.suffix} />

                {/* Label */}
                <p className="text-[#6B7280] font-semibold mt-4 text-base">
                  {stat.label}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center max-w-2xl mx-auto bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] rounded-2xl p-8 sm:p-12 border border-[#A7F3D0] shadow-md"
        >
          <p className="text-[#111827] text-lg sm:text-xl font-semibold mb-2">
            Join the revolution in digital healthcare
          </p>
          <p className="text-[#6B7280] font-light">
            Thousands of healthcare professionals choose AlbinoLabs every month. See why leading clinics trust us.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
