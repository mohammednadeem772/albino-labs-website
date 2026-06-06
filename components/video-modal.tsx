'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function VideoModal({ isOpen, onClose }: VideoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 z-10 flex items-center gap-2 text-sm font-medium"
            >
              <span>Press ESC or click to close</span>
              <span className="text-lg">✕</span>
            </button>

            <div className="w-full bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <div className="aspect-video bg-black flex items-center justify-center">
                {/* VIDEO CONFIGURATION */}
                {/* YouTube: https://www.youtube.com/embed/VIDEO_ID?autoplay=1&rel=0&modestbranding=1 */}
                {/* Vimeo: https://player.vimeo.com/video/VIDEO_ID?autoplay=1 */}

                {/* UPDATE VIDEO_URL BELOW WITH YOUR REAL VIDEO WHEN READY */}
                {process.env.NEXT_PUBLIC_DEMO_VIDEO_URL ? (
                  <iframe
                    width="100%"
                    height="100%"
                    src={process.env.NEXT_PUBLIC_DEMO_VIDEO_URL}
                    title="AlbinoLabs Product Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ) : (
                  <div className="text-center px-8 py-12">
                    <div className="text-6xl mb-6">🎬</div>
                    <h3 className="text-2xl font-bold text-white mb-3">AlbinoLabs Product Demo</h3>
                    <p className="text-gray-300 text-lg mb-4">Video Coming Soon</p>
                    <p className="text-gray-400 text-sm">Set NEXT_PUBLIC_DEMO_VIDEO_URL environment variable with YouTube/Vimeo embed URL</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
