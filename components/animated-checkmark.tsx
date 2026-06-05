'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const checkVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.4,
      type: 'spring',
      stiffness: 100
    }
  }
}

export default function AnimatedCheckmark() {
  return (
    <motion.div
      variants={checkVariants}
      initial="hidden"
      animate="visible"
      className="w-6 h-6"
    >
      <Check className="text-[#00A86B] w-full h-full" strokeWidth={3} />
    </motion.div>
  )
}
