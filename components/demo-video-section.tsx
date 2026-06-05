'use client'

import { motion } from 'framer-motion'
import { Play, Users } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

export default function DemoVideoSection() {
  const { setIsVideoOpen, setIsBookDemoOpen } = useModals()

  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-b from-[#F8FAFC] to-white overflow-hidden">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block mb-4 sm:mb-6"
          >
            <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider">Demo Video</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] mb-4 sm:mb-6 leading-tight">
            See AlbinoLabs In Action
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#6B7280] font-light max-w-3xl mx-auto px-2">
            Watch a 2-minute overview of how AlbinoLabs streamlines clinic operations
          </p>
        </motion.div>

        {/* Video Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto mb-16"
        >
          <div className="relative group cursor-pointer" onClick={() => setIsVideoOpen(true)}>
            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#16A34A]/20 to-[#10B981]/20 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />

            {/* Video card */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#E5E7EB] group-hover:border-[#16A34A]/30 transition-all bg-black">
              <img
                src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Demo Video Thumbnail"
                className="w-full h-auto block group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent group-hover:from-black/50 transition-all duration-300" />

              {/* Play Button */}
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-24 h-24 bg-gradient-to-br from-[#16A34A] to-[#10B981] rounded-full flex items-center justify-center shadow-2xl group-hover:shadow-3xl group-hover:from-[#10B981] group-hover:to-[#059669] transition-all"
                >
                  <Play size={48} className="text-white ml-2" fill="white" />
                </motion.div>
              </motion.button>

              {/* Badge */}
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                <span className="text-sm font-semibold text-[#111827]">2:00</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
        >
          {[
            { icon: Users, label: 'Clinics Watching', value: '500+' },
            { icon: Play, label: 'Video Views', value: '10K+' },
            { icon: Users, label: 'Avg Rating', value: '4.9/5' }
          ].map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#ECFDF5] mb-3">
                  <Icon size={24} className="text-[#16A34A]" />
                </div>
                <div className="text-3xl font-bold text-[#111827] mb-1">{stat.value}</div>
                <div className="text-[#6B7280] text-sm">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 border border-[#D1FAE5] shadow-md sm:shadow-lg"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-[#111827] mb-3 sm:mb-4">Want a personalized walkthrough?</h3>
          <p className="text-[#6B7280] mb-6 text-sm sm:text-base md:text-lg px-2">
            Schedule a live demo with our experts to see how AlbinoLabs works for your clinic
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsBookDemoOpen(true)}
            className="btn-primary"
          >
            Schedule Live Demo
          </motion.button>
        </motion.div>
      </div>

    </section>
  )
}
