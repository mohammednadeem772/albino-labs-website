'use client'

import { useModals } from '@/context/ModalContext'
import NavBar from '@/components/nav-bar'
import HeroSection from '@/components/hero-section'
import FeaturesSection from '@/components/features-section'
import DemoCTASection from '@/components/demo-cta-section'
import ProductShowcaseSection from '@/components/product-showcase-section'
import DemoVideoSection from '@/components/demo-video-section'
import ProblemSection from '@/components/problem-section'
import SolutionSection from '@/components/solution-section'
import PatientJourneySection from '@/components/patient-journey-section'
import BenefitsSection from '@/components/benefits-section'
import SecuritySection from '@/components/security-section'
import PricingSection from '@/components/pricing-section'
import FAQSection from '@/components/faq-section'
import FinalCTASection from '@/components/final-cta-section'
import Footer from '@/components/footer'
import BookDemoModal from '@/components/book-demo-modal'
import ContactSupportModal from '@/components/contact-support-modal'
import VideoModal from '@/components/video-modal'
import ScrollToTop from '@/components/scroll-to-top'
import PartnersSection from '@/components/partners-section'
import AboutSection from '@/components/about-section'
import VisionSection from '@/components/vision-section'
import TeamSection from '@/components/team-section'
import TrustCredibilitySection from '@/components/trust-credibility-section'
import StatisticsSection from '@/components/statistics-section'
import TestimonialsSection from '@/components/testimonials-section'
import SocialProofSection from '@/components/social-proof-section'

export default function Home() {
  const { isBookDemoOpen, setIsBookDemoOpen, isContactOpen, setIsContactOpen, isVideoOpen, setIsVideoOpen } = useModals()

  return (
    <>
      <NavBar />
      <section id="hero">
        <HeroSection />
      </section>
      <StatisticsSection />
      <section id="features">
        <FeaturesSection />
      </section>
      <section id="workflow">
        <PatientJourneySection />
      </section>
      <section id="how-it-works">
        <DemoCTASection />
      </section>
      <ProductShowcaseSection />
      <TrustCredibilitySection />
      <DemoVideoSection />
      <ProblemSection />
      <SolutionSection />
      <BenefitsSection />
      <SecuritySection />
      <section id="pricing">
        <PricingSection />
      </section>
      <TestimonialsSection />
      <PartnersSection />
      <section id="about">
        <AboutSection />
      </section>
      <section id="vision">
        <VisionSection />
      </section>
      <section id="team">
        <TeamSection />
      </section>
      <SocialProofSection />
      <section id="faq">
        <FAQSection />
      </section>
      <FinalCTASection />
      <Footer />

      {/* Global Modals */}
      <BookDemoModal isOpen={isBookDemoOpen} onClose={() => setIsBookDemoOpen(false)} />
      <ContactSupportModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </>
  )
}
