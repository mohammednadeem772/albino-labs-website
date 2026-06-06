'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

export default function Footer() {
  const { setIsContactOpen } = useModals()

  return (
    <footer className="bg-[#111827] text-white">
      {/* Main Footer */}
      <div className="bg-gradient-to-b from-[#1F2937] to-[#111827]">
        <div className="container-max py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12 mb-16"
          >
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-[#16A34A] mb-2" style={{fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"}}>AlbinoLabs</h3>
                <p className="text-sm text-gray-400">Modern Healthcare OS</p>
              </div>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#16A34A] transition-colors">
                  <Mail size={16} className="text-[#16A34A]" />
                  <a href="mailto:support@albinolabs.com">support@albinolabs.com</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#16A34A] transition-colors">
                  <Phone size={16} className="text-[#16A34A]" />
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <MapPin size={16} className="text-[#16A34A]" />
                  <span>India</span>
                </div>
              </div>
              {/* Social Links */}
              <div className="flex gap-3">
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  href="#"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-lg bg-[#16A34A]/10 hover:bg-[#16A34A]/20 flex items-center justify-center transition-colors"
                >
                  <Linkedin size={18} className="text-[#16A34A]" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  href="#"
                  aria-label="Twitter"
                  className="w-10 h-10 rounded-lg bg-[#16A34A]/10 hover:bg-[#16A34A]/20 flex items-center justify-center transition-colors"
                >
                  <Twitter size={18} className="text-[#16A34A]" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  href="#"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-lg bg-[#16A34A]/10 hover:bg-[#16A34A]/20 flex items-center justify-center transition-colors"
                >
                  <Github size={18} className="text-[#16A34A]" />
                </motion.a>
              </div>
            </motion.div>

            {/* Product */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="font-bold text-white mb-4" style={{fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"}}>Product</h4>
              <ul className="space-y-3">
                <li><a href="#features" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Features</a></li>
                <li><a href="#pricing" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Security</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Roadmap</a></li>
              </ul>
            </motion.div>

            {/* Company */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Careers</a></li>
                <li><button onClick={() => setIsContactOpen(true)} className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Contact</button></li>
              </ul>
            </motion.div>

            {/* Legal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#privacy" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Privacy Policy</a></li>
                <li><a href="#terms" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Terms of Service</a></li>
                <li><a href="#security" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Security</a></li>
                <li><a href="#compliance" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Compliance</a></li>
              </ul>
            </motion.div>

            {/* Support */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="font-bold text-white mb-4">Support</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Documentation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">API Docs</a></li>
                <li><a href="#faq" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">FAQ</a></li>
                <li><a href="#" className="text-gray-400 hover:text-[#16A34A] transition-colors text-sm">Status Page</a></li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#16A34A]/20 to-transparent mb-8" />

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400"
          >
            <div>
              <p>&copy; 2024 AlbinoLabs. All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              <a href="#privacy" className="hover:text-[#16A34A] transition-colors">Privacy</a>
              <a href="#terms" className="hover:text-[#16A34A] transition-colors">Terms</a>
              <a href="#compliance" className="hover:text-[#16A34A] transition-colors">Compliance</a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-[#0F1419] py-6 border-t border-[#16A34A]/10"
      >
        <div className="container-max flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 text-xs text-gray-500">
          <div className="flex items-center gap-1">✓ SOC 2 Compliant</div>
          <div className="hidden sm:block">|</div>
          <div className="flex items-center gap-1">✓ HIPAA Certified</div>
          <div className="hidden sm:block">|</div>
          <div className="flex items-center gap-1">✓ ISO 27001</div>
          <div className="hidden sm:block">|</div>
          <div className="flex items-center gap-1">✓ 99.9% Uptime SLA</div>
        </div>
      </motion.div>
    </footer>
  )
}
