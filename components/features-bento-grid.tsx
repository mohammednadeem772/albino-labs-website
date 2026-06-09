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
  Users: <Users size={24} className="text-primary" />,
  Calendar: <Calendar size={24} className="text-primary" />,
  FileText: <FileText size={24} className="text-primary" />,
  Activity: <Activity size={24} className="text-primary" />,
  AlertTriangle: <AlertTriangle size={24} className="text-primary" />,
  Package: <Package size={24} className="text-primary" />,
  Clock: <Clock size={24} className="text-primary" />,
  Shield: <Shield size={24} className="text-primary" />,
  Palette: <Palette size={24} className="text-primary" />,
  BarChart3: <BarChart3 size={24} className="text-primary" />,
  Globe: <Globe size={24} className="text-primary" />,
  Zap: <Zap size={24} className="text-primary" />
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
          <p className="text-muted text-lg max-w-2xl mx-auto font-light">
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
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                  {icon}
                </div>
                <h3 className="heading-card mb-3 group-hover:text-primary transition-colors">
                  {module.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed font-light">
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
