'use client'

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
  const { setIsBookDemoOpen } = useModals()

  return (
    <section className="py-16 sm:py-24 md:py-32 bg-gradient-to-b from-white via-[#FAFBFF] to-white overflow-hidden">
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-block mb-4 sm:mb-6"
          >
            <span className="text-xs sm:text-sm font-semibold text-[#16A34A] uppercase tracking-wider">Pricing</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#111827] mb-4 sm:mb-6 leading-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#6B7280] font-light max-w-3xl mx-auto px-2">
            Choose the perfect plan for your clinic. All plans include a 30-day free trial. No credit card required.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 md:gap-8 lg:gap-6 px-1">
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
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111827] mb-1.5 sm:mb-2">{tier.name}</h3>
                  <p className="text-[#6B7280] font-light text-xs sm:text-sm leading-relaxed">{tier.description}</p>
                </div>

                {/* Pricing */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl sm:text-5xl font-bold text-[#111827]">{tier.price}</span>
                    {tier.period !== 'pricing' && <span className="text-xs sm:text-sm text-[#6B7280]">{tier.period}</span>}
                  </div>
                  <p className="text-xs sm:text-sm text-[#9CA3AF]">
                    {tier.period === 'pricing' ? 'Talk to our team' : 'Billed monthly. Save 20% on annual.'}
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
          className="mt-14 sm:mt-20 text-center px-4"
        >
          <p className="text-[#6B7280] text-sm sm:text-base md:text-lg">
            Have questions? Check our <a href="#faq" className="text-[#16A34A] font-semibold hover:text-[#15803D] transition-colors">FAQ</a> or <a href="#" className="text-[#16A34A] font-semibold hover:text-[#15803D] transition-colors">contact sales</a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
