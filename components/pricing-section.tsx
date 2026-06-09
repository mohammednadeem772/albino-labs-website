'use client'

import { PricingCard } from './pricing-card'

const PRICING_TIERS = [
  {
    name: 'Starter',
    price: '4999',
    yearlyPrice: '47992',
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
    price: '12999',
    yearlyPrice: '124792',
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
    yearlyPrice: 'Custom',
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
  return (
    <section className="bg-gradient-to-b from-white via-surface-alt to-white overflow-hidden">
      <div className="container-max">
        <PricingCard
          plans={PRICING_TIERS}
          title="Simple, Transparent Pricing"
          description="Choose the perfect plan for your clinic. All plans include a 30-day free trial. No credit card required."
        />
      </div>
    </section>
  )
}
