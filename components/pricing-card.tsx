'use client'

import { Switch } from "@/components/ui/switch"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"
import { Check, Star } from "lucide-react"
import { useState, useRef } from "react"
import confetti from "canvas-confetti"
import NumberFlow from "@number-flow/react"
import { useModals } from "@/context/ModalContext"

interface PricingPlan {
  name: string
  price: string
  yearlyPrice?: string
  period: string
  features: string[]
  description: string
  cta: string
  href?: string
  popular: boolean
}

interface PricingCardProps {
  plans: PricingPlan[]
  title?: string
  description?: string
}

export function PricingCard({
  plans,
  title = "Simple, Transparent Pricing",
  description = "Choose the perfect plan for your clinic. All plans include a 30-day free trial. No credit card required.",
}: PricingCardProps) {
  const [isMonthly, setIsMonthly] = useState(true)
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const switchRef = useRef<HTMLButtonElement>(null)
  const { setIsBookDemoOpen } = useModals()

  const handleToggle = (checked: boolean) => {
    setIsMonthly(!checked)
    if (checked && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2

      confetti({
        particleCount: 50,
        spread: 60,
        origin: {
          x: x / window.innerWidth,
          y: y / window.innerHeight,
        },
        colors: ["#16A34A", "#10B981", "#6EE7B7", "#DBEAFE"],
        ticks: 200,
        gravity: 1.2,
        decay: 0.94,
        startVelocity: 30,
        shapes: ["circle"],
      })
    }
  }

  return (
    <div className="w-full py-8 sm:py-12 md:py-16">
      <div className="text-center space-y-2 sm:space-y-3 mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#111827]">{title}</h2>
        <p className="text-sm sm:text-base text-[#6B7280] max-w-2xl mx-auto px-2">{description}</p>
      </div>

      <div className="flex justify-center mb-8">
        <label className="relative inline-flex items-center cursor-pointer gap-2 sm:gap-3">
          <span className={cn("font-semibold text-xs sm:text-sm", !isMonthly && "text-[#6B7280]")}>
            Monthly
          </span>
          <Switch
            ref={switchRef as any}
            checked={!isMonthly}
            onCheckedChange={handleToggle}
            className="relative"
          />
          <span className={cn("font-semibold text-xs sm:text-sm whitespace-nowrap", isMonthly && "text-[#6B7280]")}>
            Annual
            <span className="ml-1 sm:ml-2 text-[#16A34A] font-bold text-xs">(Save 20%)</span>
          </span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-4 md:gap-5">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 1 }}
            whileInView={
              isDesktop
                ? {
                    y: plan.popular ? -20 : 0,
                    opacity: 1,
                    x: index === 2 ? -30 : index === 0 ? 30 : 0,
                    scale: index === 0 || index === 2 ? 0.94 : 1.0,
                  }
                : {}
            }
            viewport={{ once: true }}
            transition={{
              duration: 1.6,
              type: "spring",
              stiffness: 100,
              damping: 30,
              delay: 0.2,
              opacity: { duration: 0.5 },
            }}
            className={cn(
              "rounded-lg sm:rounded-xl border-[1px] p-4 sm:p-5 md:p-6 bg-white text-center lg:flex lg:flex-col lg:justify-center relative",
              plan.popular ? "border-[#16A34A] border-2 shadow-md sm:shadow-lg" : "border-[#E5E7EB] shadow-sm",
              "flex flex-col",
              !plan.popular && "md:mt-5",
              index === 0 || index === 2
                ? "z-0 transform translate-x-0 translate-y-0 -translate-z-[50px]"
                : "z-10",
              index === 0 && "origin-right",
              index === 2 && "origin-left"
            )}
          >
            {plan.popular && (
              <div className="absolute -top-3 right-1 sm:right-0 bg-gradient-to-r from-[#16A34A] to-[#10B981] py-0.5 px-2 sm:py-1 sm:px-3 rounded-full flex items-center gap-0.5 sm:gap-1 shadow-md">
                <Star className="text-white h-3 w-3 sm:h-4 sm:w-4 fill-current" />
                <span className="text-white text-xs font-bold">POPULAR</span>
              </div>
            )}
            <div className="flex-1 flex flex-col">
              <p className="text-sm sm:text-base font-semibold text-[#6B7280]">{plan.name}</p>
              <div className="mt-3 sm:mt-4 flex items-center justify-center gap-x-1 sm:gap-x-2">
                <span className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
                  {plan.price === 'Custom' ? (
                    <span>Custom</span>
                  ) : (
                    <>
                      ₹
                      <NumberFlow
                        value={isMonthly ? Number(plan.price) : Number(plan.yearlyPrice || plan.price)}
                        willChange
                      />
                    </>
                  )}
                </span>
                {plan.period !== "pricing" && (
                  <span className="text-xs sm:text-sm font-semibold leading-5 text-[#6B7280]">
                    /{isMonthly ? "month" : "year"}
                  </span>
                )}
              </div>

              <p className="text-xs leading-4 text-[#6B7280] mt-1">
                {isMonthly ? "Billed monthly" : "Billed annually. 20% savings!"}
              </p>

              <ul className="mt-4 sm:mt-5 gap-2 sm:gap-2.5 flex flex-col flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 sm:gap-2.5">
                    <Check className="h-4 w-4 sm:h-5 sm:w-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
                    <span className="text-left text-[#6B7280] text-xs sm:text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <hr className="w-full my-3 sm:my-4 border-[#E5E7EB]" />

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsBookDemoOpen(true)}
                className={cn(
                  "w-full py-2.5 sm:py-3 px-4 sm:px-6 rounded-md sm:rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300",
                  plan.popular
                    ? "bg-[#16A34A] text-white hover:bg-[#15803D] shadow-sm hover:shadow-md"
                    : "bg-[#F3F4F6] text-[#111827] hover:bg-[#E5E7EB] border border-[#E5E7EB]"
                )}
              >
                {plan.cta}
              </motion.button>
              <p className="mt-2.5 sm:mt-3 text-xs leading-4 text-[#9CA3AF]">{plan.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
