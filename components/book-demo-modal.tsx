'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Phone, Building2, Loader2, Check, Shield } from 'lucide-react'
import { trackCTAClick, trackFormSubmit } from '@/lib/analytics'

interface BookDemoModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function BookDemoModal({ isOpen, onClose }: BookDemoModalProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    organization: '',
    hospitalClinicName: '',
    businessEmail: '',
    contactNumber: '',
    dataProtection: false
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement
    const { name, type, value } = target

    if (type === 'checkbox') {
      const checked = (target as HTMLInputElement).checked
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.firstName || !formData.lastName || !formData.businessEmail || !formData.contactNumber || !formData.hospitalClinicName || !formData.dataProtection) {
      setError('Please fill all fields and accept the data protection terms')
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.businessEmail)) {
      setError('Please enter a valid business email')
      return
    }

    setLoading(true)

    try {
      // Track form submission
      trackFormSubmit('book_demo', true)
      trackCTAClick('book_demo_submit', 'demo_modal')

      // Show success immediately
      setSubmitted(true)

      // Submit to Google Sheets in background (fire-and-forget)
      fetch('/api/submit-demo-booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          organization: formData.organization,
          hospitalClinicName: formData.hospitalClinicName,
          businessEmail: formData.businessEmail,
          contactNumber: formData.contactNumber,
        }),
      }).then(res => {
        if (res.ok) console.log('✓ Data saved to Google Sheet')
        else console.error('Booking save failed')
      }).catch(err => console.error('Booking error:', err))
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          organization: '',
          hospitalClinicName: '',
          businessEmail: '',
          contactNumber: '',
          dataProtection: false
        })
        setSubmitted(false)
        onClose()
      }, 2500)
    } catch (err) {
      console.error('Error submitting form:', err)
      setError('Error submitting form. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#16A34A] to-[#10B981] p-6 sm:p-8 relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X size={20} className="text-white" />
              </button>
              <h2 className="text-2xl font-bold text-white mb-1">Book Your Demo</h2>
              <p className="text-white/80 text-sm">See AlbinoLabs transform your clinic</p>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <motion.div
                    animate={{ scale: [0.8, 1.1, 1] }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] rounded-full flex items-center justify-center mb-6"
                  >
                    <Check size={40} className="text-[#16A34A]" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-[#111827] mb-2">Demo Booked Successfully!</h3>
                  <p className="text-base text-[#6B7280] text-center">
                    Thank you for your interest. Our team will contact you within 2 hours to confirm your demo time.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Error message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700"
                    >
                      {error}
                    </motion.div>
                  )}

                  {/* First Name */}
                  <div>
                    <label htmlFor="firstName" className="text-sm font-medium text-[#111827] mb-2">
                      First Name *
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="John"
                      className="w-full px-4 py-2.5 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label htmlFor="lastName" className="text-sm font-medium text-[#111827] mb-2">
                      Last Name *
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className="w-full px-4 py-2.5 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all"
                    />
                  </div>

                  {/* Organization */}
                  <div>
                    <label htmlFor="organization" className="text-sm font-medium text-[#111827] mb-2">
                      Organization
                    </label>
                    <input
                      id="organization"
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Your Organization"
                      className="w-full px-4 py-2.5 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all"
                    />
                  </div>

                  {/* Hospital/Clinic Name */}
                  <div>
                    <label htmlFor="hospitalClinicName" className="flex items-center gap-2 text-sm font-medium text-[#111827] mb-2">
                      <Building2 size={16} className="text-[#16A34A]" />
                      Hospital/Clinic Name *
                    </label>
                    <input
                      id="hospitalClinicName"
                      type="text"
                      name="hospitalClinicName"
                      value={formData.hospitalClinicName}
                      onChange={handleChange}
                      placeholder="City Medical Hospital"
                      className="w-full px-4 py-2.5 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all"
                    />
                  </div>

                  {/* Business Email */}
                  <div>
                    <label htmlFor="businessEmail" className="block text-sm font-medium text-[#111827] mb-2 flex items-center gap-2">
                      <Mail size={16} className="text-[#16A34A]" />
                      Business Email *
                    </label>
                    <input
                      id="businessEmail"
                      type="email"
                      name="businessEmail"
                      value={formData.businessEmail}
                      onChange={handleChange}
                      placeholder="john@hospital.com"
                      className="w-full px-4 py-2.5 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all"
                    />
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label htmlFor="contactNumber" className="block text-sm font-medium text-[#111827] mb-2 flex items-center gap-2">
                      <Phone size={16} className="text-[#16A34A]" />
                      Contact Number *
                    </label>
                    <input
                      id="contactNumber"
                      type="tel"
                      name="contactNumber"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A34A] transition-all"
                    />
                  </div>

                  {/* Data Protection Checkbox */}
                  <div className="flex items-start gap-3 pt-2 p-4 bg-[#F0FDF4] rounded-lg border border-[#DCFCE7]">
                    <input
                      id="dataProtection"
                      type="checkbox"
                      name="dataProtection"
                      checked={formData.dataProtection}
                      onChange={handleChange}
                      className="mt-1 w-4 h-4 accent-[#16A34A] cursor-pointer"
                    />
                    <label htmlFor="dataProtection" className="text-sm text-[#6B7280] flex items-start gap-2">
                      <Shield size={16} className="text-[#16A34A] flex-shrink-0 mt-0.5" />
                      <span>I agree to the Data Protection & Privacy policy and consent to receive communications from AlbinoLabs *</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-[#16A34A] to-[#10B981] text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-70 mt-6 inline-flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Booking...
                      </>
                    ) : (
                      'Book Demo'
                    )}
                  </motion.button>

                  <p className="text-xs text-[#9CA3AF] text-center">
                    We typically respond within 2 hours
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
