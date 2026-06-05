'use client'

import { motion } from 'framer-motion'
import {
  Users,
  Calendar,
  FileText,
  Activity,
  AlertTriangle,
  Package,
  Clock,
  Shield,
  Palette,
  BarChart3,
  Globe,
  Zap
} from 'lucide-react'
import { CORE_MODULES } from '@/lib/constants'

const ICON_MAP: Record<string, React.ReactNode> = {
  Users: <Users size={24} className="text-[#00A86B]" />,
  Calendar: <Calendar size={24} className="text-[#00A86B]" />,
  FileText: <FileText size={24} className="text-[#00A86B]" />,
  Activity: <Activity size={24} className="text-[#00A86B]" />,
  AlertTriangle: <AlertTriangle size={24} className="text-[#00A86B]" />,
  Package: <Package size={24} className="text-[#00A86B]" />,
  Clock: <Clock size={24} className="text-[#00A86B]" />,
  Shield: <Shield size={24} className="text-[#00A86B]" />,
  Palette: <Palette size={24} className="text-[#00A86B]" />,
  BarChart3: <BarChart3 size={24} className="text-[#00A86B]" />,
  Globe: <Globe size={24} className="text-[#00A86B]" />,
  Zap: <Zap size={24} className="text-[#00A86B]" />
}

export default function FeaturesBentoGrid() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-white">
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="heading-section mb-4">Everything You Need</h2>
          <p className="text-[#666666] text-lg max-w-2xl mx-auto font-light">
            Complete healthcare management in one unified platform
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_MODULES.map((module, idx) => {
            const icon = ICON_MAP[module.icon] || ICON_MAP.Package

            return (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="card group hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#00A86B]/10">
                  {icon}
                </div>
                <h3 className="heading-card mb-3 group-hover:text-[#00A86B] transition-colors">
                  {module.title}
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed font-light">
                  {module.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
