'use client'

import { motion } from 'framer-motion'
import { Linkedin, Twitter, Mail } from 'lucide-react'

const TEAM_MEMBERS = [
  {
    name: 'Arjun Sharma',
    role: 'Founder & CEO',
    image: '/images/team/arjun-sharma.jpg',
    initials: 'AS',
    color: 'from-blue-100 to-blue-50',
    bio: 'Healthcare tech entrepreneur with 10+ years in digital health. Passionate about making healthcare accessible.',
    social: { linkedin: '#', twitter: '#', email: 'arjun@albinolabs.com' }
  },
  {
    name: 'Priya Patel',
    role: 'CTO & Co-Founder',
    image: '/images/team/priya-patel.jpg',
    initials: 'PP',
    color: 'from-purple-100 to-purple-50',
    bio: 'Full-stack engineer leading our technical vision. Expert in scalable healthcare systems.',
    social: { linkedin: '#', twitter: '#', email: 'priya@albinolabs.com' }
  },
  {
    name: 'Dr. Rahul Mehta',
    role: 'Chief Medical Officer',
    image: '/images/team/rahul-mehta.jpg',
    initials: 'RM',
    color: 'from-red-100 to-red-50',
    bio: 'Practicing physician with expertise in clinical workflows. Ensures our products serve real clinical needs.',
    social: { linkedin: '#', twitter: '#', email: 'rahul@albinolabs.com' }
  },
  {
    name: 'Kavya Singh',
    role: 'VP Product',
    image: '/images/team/kavya-singh.jpg',
    initials: 'KS',
    color: 'from-pink-100 to-pink-50',
    bio: 'Product strategist focused on user experience and innovation. Drives our product roadmap.',
    social: { linkedin: '#', twitter: '#', email: 'kavya@albinolabs.com' }
  },
  {
    name: 'Aditya Kumar',
    role: 'Head of Operations',
    image: '/images/team/aditya-kumar.jpg',
    initials: 'AK',
    color: 'from-amber-100 to-amber-50',
    bio: 'Operations expert scaling AlbinoLabs across India. Focused on customer success and growth.',
    social: { linkedin: '#', twitter: '#', email: 'aditya@albinolabs.com' }
  },
  {
    name: 'Sneha Desai',
    role: 'Head of Design',
    image: '/images/team/sneha-desai.jpg',
    initials: 'SD',
    color: 'from-green-100 to-green-50',
    bio: 'UX/UI designer crafting intuitive healthcare interfaces. Focused on simplifying complexity.',
    social: { linkedin: '#', twitter: '#', email: 'sneha@albinolabs.com' }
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

export default function TeamSection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-b from-white via-[#F0FDF4] to-white overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-0 w-96 h-96 bg-[#16A34A]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 right-0 w-80 h-80 bg-[#10B981]/5 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider px-3 py-1.5 bg-[#ECFDF5] rounded-full inline-block mb-4 sm:mb-6">Meet The Team</span>
          <h2 className="heading-section mb-4 sm:mb-6">
            Talented People, <span className="bg-gradient-to-r from-[#16A34A] to-[#10B981] bg-clip-text text-transparent">Shared Mission</span>
          </h2>
          <p className="body-lg max-w-3xl mx-auto px-2 text-[#6B7280]">
            Healthcare technologists, clinicians, and innovators united by a single goal: making healthcare operations simpler, safer, and more human.
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.name}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-[#E5E7EB] hover:border-[#16A34A]/30 shadow-md hover:shadow-xl transition-all h-full flex flex-col">
                {/* Image section */}
                <div className={`relative h-48 sm:h-56 bg-gradient-to-br ${member.color} flex items-center justify-center overflow-hidden group-hover:shadow-lg transition-all duration-300`}>
                  {/* Check if image exists, show it, otherwise show initials */}
                  <picture>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        // If image fails to load, hide it and show initials fallback
                        (e.target as HTMLImageElement).style.display = 'none'
                      }}
                    />
                  </picture>

                  {/* Fallback: Show initials if image doesn't exist */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] flex items-center justify-center" id={`fallback-${member.name}`}>
                    <span className="text-5xl sm:text-6xl font-bold text-[#16A34A]">{member.initials}</span>
                  </div>

                  {/* Overlay with social */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <motion.a
                      href={member.social.linkedin}
                      whileHover={{ scale: 1.2, rotate: 12 }}
                      className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:text-[#16A34A] transition-colors"
                      title="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </motion.a>
                    <motion.a
                      href={member.social.twitter}
                      whileHover={{ scale: 1.2, rotate: 12 }}
                      className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:text-[#16A34A] transition-colors"
                      title="Twitter"
                    >
                      <Twitter size={18} />
                    </motion.a>
                    <motion.a
                      href={`mailto:${member.social.email}`}
                      whileHover={{ scale: 1.2, rotate: 12 }}
                      className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg hover:text-[#16A34A] transition-colors"
                      title="Email"
                    >
                      <Mail size={18} />
                    </motion.a>
                  </div>
                </div>

                {/* Info section */}
                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <h3 className="text-lg sm:text-xl font-bold text-[#111827] mb-1">{member.name}</h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#16A34A] mb-3">
                    {member.role}
                  </p>
                  <p className="text-[#6B7280] text-sm leading-relaxed flex-grow">
                    {member.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 border border-[#A7F3D0] shadow-md"
        >
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#111827] mb-3 sm:mb-4">
            Interested in joining our team?
          </h3>
          <p className="text-[#6B7280] mb-6 text-sm sm:text-base md:text-lg">
            We're always looking for talented individuals passionate about healthcare innovation.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            View Open Positions
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
