'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { useModals } from '@/context/ModalContext'

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { setIsBookDemoOpen } = useModals()

  const navItems = [
    { label: 'Features', href: '#features' },
    { label: 'How it Works', href: '#workflow' },
    { label: 'About', href: '#about' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' }
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB] backdrop-blur-sm bg-white/95 shadow-sm">
      <div className="container-max flex items-center justify-between h-14 sm:h-16 md:h-20 gap-4">
        {/* Logo */}
        <Link href="/" className="font-bold text-lg sm:text-xl text-[#16A34A] flex-shrink-0">
          AlbinoLabs
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 flex-1 justify-center">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="underline-hover text-[#111827] font-medium text-sm hover:text-[#16A34A] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button onClick={() => setIsBookDemoOpen(true)} className="btn-primary">
            Book Demo
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 hover:bg-[#F3F4F6] rounded-lg transition-colors flex-shrink-0"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X size={24} className="text-[#111827]" />
          ) : (
            <Menu size={24} className="text-[#111827]" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-[#E5E7EB] shadow-md"
          >
            <div className="container-max py-4 sm:py-6 flex flex-col gap-4 sm:gap-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[#111827] font-medium text-sm hover:text-[#16A34A] transition-colors py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button onClick={() => { setIsBookDemoOpen(true); setMobileOpen(false) }} className="btn-primary w-full mt-2">
                Book Demo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
