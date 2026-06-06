'use client'

import Head from 'next/head'

export default function SEOSchema() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'AlbinoLabs',
    description: 'Modern Healthcare Operating System - Unified clinic management platform for patient care, appointments, EMR, pharmacy, and more',
    url: 'https://albinolabs.com',
    applicationCategory: 'BusinessApplication',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: '4999',
      highPrice: 'Contact for custom pricing',
      offerCount: '3'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '500',
      bestRating: '5',
      worstRating: '1'
    },
    creator: {
      '@type': 'Organization',
      name: 'AlbinoLabs',
      url: 'https://albinolabs.com',
      logo: 'https://albinolabs.com/logo.png'
    },
    operatingSystem: 'Web-based',
    screenshot: [
      'https://albinolabs.com/screenshots/dashboard-appointment.png',
      'https://albinolabs.com/screenshots/consultation-emr.png',
      'https://albinolabs.com/screenshots/pharmacy-operations.png',
      'https://albinolabs.com/screenshots/patient-records.png'
    ]
  }

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AlbinoLabs',
    url: 'https://albinolabs.com',
    logo: 'https://albinolabs.com/logo.png',
    description: 'Modern Healthcare Operating System for clinic management',
    sameAs: [
      'https://www.linkedin.com/company/albinolabs',
      'https://twitter.com/albinolabs'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      telephone: '+91-98765-43210',
      email: 'support@albinolabs.com',
      areaServed: 'IN',
      availableLanguage: ['en', 'ta', 'ur']
    }
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://albinolabs.com'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Features',
        item: 'https://albinolabs.com#features'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Pricing',
        item: 'https://albinolabs.com#pricing'
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  )
}
