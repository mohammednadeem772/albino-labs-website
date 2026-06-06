// Analytics tracking utilities
// Supports Google Analytics 4, custom events, and conversion tracking

export type EventCategory =
  | 'engagement'
  | 'conversion'
  | 'content'
  | 'error'

export interface AnalyticsEvent {
  category: EventCategory
  action: string
  label?: string
  value?: number
  custom?: Record<string, any>
}

/**
 * Track page views (automatically handled by Next.js GA integration)
 */
export const trackPageView = (path: string, title: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.NEXT_PUBLIC_GA_ID || '', {
      page_path: path,
      page_title: title
    })
  }
}

/**
 * Track custom events
 */
export const trackEvent = (event: AnalyticsEvent) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
      ...event.custom
    })
  }
}

/**
 * Track CTA clicks (Book Demo, Start Trial, etc.)
 */
export const trackCTAClick = (ctaName: string, location: string) => {
  trackEvent({
    category: 'conversion',
    action: 'cta_click',
    label: ctaName,
    custom: { location }
  })
}

/**
 * Track section views (for engagement tracking)
 */
export const trackSectionView = (sectionName: string) => {
  trackEvent({
    category: 'engagement',
    action: 'section_view',
    label: sectionName
  })
}

/**
 * Track video plays
 */
export const trackVideoPlay = (videoTitle: string) => {
  trackEvent({
    category: 'engagement',
    action: 'video_play',
    label: videoTitle
  })
}

/**
 * Track form submissions
 */
export const trackFormSubmit = (formName: string, success: boolean) => {
  trackEvent({
    category: 'conversion',
    action: 'form_submit',
    label: formName,
    custom: { success }
  })
}

/**
 * Track testimonial interactions
 */
export const trackTestimonialView = (clinicName: string) => {
  trackEvent({
    category: 'engagement',
    action: 'testimonial_view',
    label: clinicName
  })
}

/**
 * Track screenshot/modal views
 */
export const trackModalOpen = (modalType: string, itemName: string) => {
  trackEvent({
    category: 'engagement',
    action: 'modal_open',
    label: `${modalType}_${itemName}`
  })
}

/**
 * Track FAQ interactions
 */
export const trackFAQToggle = (question: string, opened: boolean) => {
  trackEvent({
    category: 'engagement',
    action: opened ? 'faq_open' : 'faq_close',
    label: question
  })
}

/**
 * Track scroll depth
 */
export const trackScrollDepth = (percentage: number) => {
  trackEvent({
    category: 'engagement',
    action: 'scroll_depth',
    value: percentage
  })
}

/**
 * Track errors (for debugging)
 */
export const trackError = (errorMessage: string, errorLocation: string) => {
  trackEvent({
    category: 'error',
    action: 'error_occurrence',
    label: errorLocation,
    custom: { error: errorMessage }
  })
}

// Declare gtag for TypeScript
declare global {
  interface Window {
    gtag?: (command: string, ...args: any[]) => void
  }
}
