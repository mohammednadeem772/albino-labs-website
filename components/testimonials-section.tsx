'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Dr. Rajesh Kumar',
    clinic: 'Kumar Clinic, Bangalore',
    role: 'Founder & Chief Physician',
    image: '/images/testimonials/rajesh-kumar.jpg',
    initials: 'RK',
    color: 'from-blue-100 to-blue-50',
    content: 'AlbinoLabs cut our paperwork by 70%. We now see 30% more patients daily without hiring additional staff. The EMR integration is seamless.',
    metric: '70% less paperwork',
    rating: 5
  },
  {
    name: 'Priya Sharma',
    clinic: 'Sharma Healthcare Network',
    role: 'Operations Manager',
    image: '/images/testimonials/priya-sharma.jpg',
    initials: 'PS',
    color: 'from-purple-100 to-purple-50',
    content: 'Managing 5 clinics used to be chaos. Now everything is centralized. Patient scheduling, pharmacy inventory, billing — all in one place. It\'s transformed how we operate.',
    metric: '5 clinics unified',
    rating: 5
  },
  {
    name: 'Dr. Anil Patel',
    clinic: 'Patel Multispecialty Hospital',
    role: 'Head of Clinical Operations',
    image: '/images/testimonials/anil-patel.jpg',
    initials: 'AP',
    color: 'from-red-100 to-red-50',
    content: 'The real-time token queue system eliminated patient wait times. Patient satisfaction scores improved by 45%. That\'s the kind of impact we were looking for.',
    metric: '45% better satisfaction',
    rating: 5
  },
  {
    name: 'Meera Singh',
    clinic: 'Singh Pharmacy + Clinic',
    role: 'Pharmacy Manager',
    image: '/images/testimonials/meera-singh.jpg',
    initials: 'MS',
    color: 'from-pink-100 to-pink-50',
    content: 'Pharmacy inventory management was our biggest headache. AlbinoLabs\' FEFO tracking and expiry alerts have saved us thousands in expired stock. Game changer.',
    metric: '₹50K+ saved annually',
    rating: 5
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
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

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-b from-white via-[#F9FAFB] to-white overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-[#16A34A]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-0 w-80 h-80 bg-[#10B981]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider px-3 py-1.5 bg-[#ECFDF5] rounded-full inline-block mb-4 sm:mb-6">Success Stories</span>
          <h2 className="heading-section mb-4 sm:mb-6">
            Loved by Healthcare Providers
          </h2>
          <p className="body-lg max-w-3xl mx-auto px-2 text-[#6B7280]">
            Real results from real clinics. See how AlbinoLabs is transforming healthcare operations across India.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={testimonial.name}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="relative h-full bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E7EB] hover:border-[#16A34A]/30 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#16A34A] to-[#10B981] rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Quote Icon */}
                <div className="mb-4 flex items-center gap-3">
                  <Quote size={20} className="text-[#16A34A]/40" />
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-[#FBBF24] text-[#FBBF24]" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-[#6B7280] leading-relaxed mb-6 flex-grow italic">
                  "{testimonial.content}"
                </p>

                {/* Divider */}
                <div className="h-px bg-[#E5E7EB] mb-6 group-hover:bg-[#16A34A]/20 transition-colors" />

                {/* Author & Metric */}
                <div className="flex items-start gap-4">
                  {/* Profile image/avatar */}
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center flex-shrink-0 overflow-hidden`}>
                    <picture>
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // If image fails, show initials
                          (e.target as HTMLImageElement).style.display = 'none'
                        }}
                      />
                    </picture>
                    {/* Fallback initials */}
                    <span className="text-lg sm:text-xl font-bold text-[#16A34A]">{testimonial.initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-[#111827] text-sm sm:text-base">{testimonial.name}</h4>
                    <p className="text-xs sm:text-sm text-[#16A34A] font-semibold mb-1">{testimonial.role}</p>
                    <p className="text-xs text-[#6B7280]">{testimonial.clinic}</p>
                    <div className="mt-3 px-3 py-1.5 bg-[#ECFDF5] rounded-lg inline-block">
                      <p className="text-xs font-bold text-[#16A34A]">{testimonial.metric}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16 px-4 sm:px-0"
        >
          {[
            { stat: '500+', label: 'Active Clinics' },
            { stat: '2M+', label: 'Patients Managed' },
            { stat: '98%', label: 'Satisfaction' },
            { stat: '24/7', label: 'Expert Support' }
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
              className="text-center bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] rounded-xl p-4 sm:p-6 border border-[#A7F3D0]"
            >
              <div className="text-2xl sm:text-3xl font-bold text-[#16A34A] mb-1">{item.stat}</div>
              <div className="text-xs sm:text-sm text-[#6B7280] font-medium">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] rounded-2xl p-8 sm:p-12 border border-[#A7F3D0] shadow-md"
        >
          <h3 className="heading-subsection mb-3 sm:mb-4">
            Ready to Join Hundreds of Thriving Clinics?
          </h3>
          <p className="body-lg max-w-2xl mx-auto px-2 text-[#6B7280] mb-6">
            Start your 30-day free trial today. No credit card required. See the AlbinoLabs difference.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center gap-2"
          >
            Start Free Trial
            <span>→</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
