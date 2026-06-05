'use client'

import { motion } from 'framer-motion'
import { X } from 'lucide-react'

const xVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.3,
      type: 'spring',
      stiffness: 100
    }
  }
}

export default function AnimatedXMark() {
  return (
    <motion.div
      variants={xVariants}
      initial="hidden"
      animate="visible"
      className="w-5 h-5"
    >
      <X className="text-red-500 w-full h-full" strokeWidth={3} />
    </motion.div>
  )
}
