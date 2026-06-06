'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useModals } from '@/context/ModalContext'

const PRICING_TIERS = [
  {
    name: 'Starter',
    price: '₹4,999',
    period: '/month',
    description: 'Perfect for small clinics just getting started',
    cta: 'Start Free Trial',
    popular: false,
    features: [
      'Up to 1 clinic branch',
      'Up to 5 doctors',
      'Up to 500 patients',
      'Patient management',
      'Appointment scheduling',
      'Basic EMR',
      'Email support'
    ]
  },
  {
    name: 'Professional',
    price: '₹12,999',
    period: '/month',
    description: 'For growing multi-location practices',
    cta: 'Start Free Trial',
    popular: true,
    features: [
      'Up to 5 clinic branches',
      'Up to 50 doctors',
      'Up to 10,000 patients',
      'Complete patient management',
      'Smart appointment scheduling',
      'Full EMR & prescriptions',
      'Pharmacy management',
      'Reports & analytics',
      'Priority email & chat support',
      'Custom integrations'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    description: 'For large hospital networks with unique needs',
    cta: 'Contact Sales',
    popular: false,
    features: [
      'Unlimited clinic branches',
      'Unlimited doctors',
      'Unlimited patients',
      'Everything in Professional',
      'Dedicated account manager',
      'Custom development',
      'On-premise deployment',
      'Advanced security features',
      '24/7 phone & chat support',
      'SLA guarantee'
    ]
  }
]

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false)
  const { setIsBookDemoOpen } = useModals()

  // Calculate annual prices (20% discount)
  const getPrice = (monthlyPrice: string, isAnnual: boolean) => {
    if (!isAnnual || monthlyPrice === 'Custom') return monthlyPrice
    const monthly = parseInt(monthlyPrice.replace('₹', '').replace(',', ''))
    const annual = Math.round(monthly * 12 * 0.8)
    return `₹${annual.toLocaleString()}`
  }

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-b from-white via-[#FAFBFF] to-white overflow-hidden">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 sm:mb-14"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block mb-4 sm:mb-6"
          >
            <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider">Pricing</span>
          </motion.div>
          <h2 className="heading-section mb-4 sm:mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="body-base max-w-3xl mx-auto px-2 text-[#6B7280]">
            Choose the perfect plan for your clinic. All plans include a 30-day free trial. No credit card required.
          </p>

          {/* Pricing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-4 mt-8"
          >
            <span className={`font-semibold transition-colors ${!isAnnual ? 'text-[#111827]' : 'text-[#9CA3AF]'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                isAnnual ? 'bg-[#16A34A]' : 'bg-[#E5E7EB]'
              }`}
            >
              <span
                className={`inline-block h-7 w-7 transform rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-7' : 'translate-x-0.5'
                }`}
              />
            </button>
            <span className={`font-semibold transition-colors ${isAnnual ? 'text-[#111827]' : 'text-[#9CA3AF]'}`}>
              Annual
            </span>
            {isAnnual && (
              <span className="ml-2 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#16A34A] font-bold text-xs">
                Save 20%
              </span>
            )}
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 md:gap-6 lg:gap-5 px-1 mb-10 sm:mb-14">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`relative rounded-2xl transition-all duration-300 ${
                tier.popular
                  ? 'md:scale-105 ring-2 ring-[#16A34A]'
                  : ''
              }`}
            >
              {/* Background */}
              <div className={`absolute inset-0 rounded-2xl -z-10 ${
                tier.popular
                  ? 'bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] shadow-2xl'
                  : 'bg-white shadow-lg'
              }`} />

              <div className={`relative rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 lg:p-10 h-full flex flex-col border shadow-md sm:shadow-lg transition-all ${
                tier.popular
                  ? 'border-[#16A34A]/50 bg-white'
                  : 'border-[#E5E7EB] bg-white'
              }`}>
                {/* Popular Badge */}
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-1.5 bg-gradient-to-r from-[#16A34A] to-[#10B981] text-white text-xs font-bold rounded-full shadow-lg">
                      MOST POPULAR
                    </div>
                  </div>
                )}

                {/* Tier Name & Description */}
                <div className={`mb-6 sm:mb-8 ${tier.popular ? 'pt-2 sm:pt-4' : ''}`}>
                  <h3 className="heading-feature mb-1.5 sm:mb-2">{tier.name}</h3>
                  <p className="body-sm text-[#6B7280]">{tier.description}</p>
                </div>

                {/* Pricing */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl sm:text-5xl font-bold text-[#111827]">
                      {getPrice(tier.price, isAnnual)}
                    </span>
                    {tier.period !== 'pricing' && (
                      <span className="text-xs sm:text-sm text-[#6B7280]">
                        {isAnnual ? '/year' : '/month'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#9CA3AF]">
                    {tier.period === 'pricing'
                      ? 'Talk to our team'
                      : isAnnual
                        ? 'Billed annually. 20% savings!'
                        : 'Billed monthly. Switch to annual to save 20%.'
                    }
                  </p>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsBookDemoOpen(true)}
                  className={`w-full py-3 sm:py-3.5 px-5 sm:px-6 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 mb-6 sm:mb-8 inline-flex items-center justify-center gap-2 min-h-[44px] ${
                    tier.popular
                      ? 'bg-[#16A34A] text-white hover:bg-[#15803D] shadow-md sm:shadow-lg hover:shadow-lg sm:hover:shadow-xl'
                      : 'bg-[#F3F4F6] text-[#111827] hover:bg-[#E5E7EB] border border-[#E5E7EB] shadow-sm hover:shadow-md'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight size={16} className="sm:w-4.5 sm:h-4.5" />
                </motion.button>

                {/* Divider */}
                <div className="h-px bg-[#E5E7EB] mb-6 sm:mb-8" />

                {/* Features List */}
                <div className="space-y-3 sm:space-y-4 flex-grow">
                  {tier.features.map((feature, idx) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.05 }}
                      className="flex items-start gap-2 sm:gap-3"
                    >
                      <div className={`flex-shrink-0 mt-0.5 sm:mt-1 p-0.5 sm:p-1 rounded-full ${
                        tier.popular ? 'bg-[#ECFDF5]' : 'bg-[#F3F4F6]'
                      }`}>
                        <Check size={14} className={`sm:w-4 sm:h-4 ${tier.popular ? 'text-[#16A34A]' : 'text-[#9CA3AF]'}`} />
                      </div>
                      <span className="text-xs sm:text-sm text-[#6B7280] leading-relaxed">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Footer note */}
                <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-[#E5E7EB]">
                  <p className="text-xs text-[#9CA3AF] text-center leading-relaxed">
                    30-day free trial. No credit card required.
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 sm:mt-12 text-center px-4"
        >
          <p className="text-[#6B7280] text-sm sm:text-base md:text-lg">
            Have questions? Check our <a href="#faq" className="text-[#16A34A] font-semibold hover:text-[#15803D] transition-colors">FAQ</a> or <a href="#" className="text-[#16A34A] font-semibold hover:text-[#15803D] transition-colors">contact sales</a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
