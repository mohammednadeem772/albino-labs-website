export const SITE_NAME = 'AlbinoLabs'
export const SITE_URL = 'https://albinolabs.com'
export const API_URL = 'https://app.albinolabs.com'

export const CORE_MODULES = [
  { title: 'Patient Management', icon: 'Users', description: 'Complete patient registry with timelines & documents' },
  { title: 'Appointments', icon: 'Calendar', description: 'Smart scheduling with token queue management' },
  { title: 'EMR & Prescriptions', icon: 'FileText', description: 'Electronic records with one-click PDF prescriptions' },
  { title: 'Vitals Tracking', icon: 'Activity', description: 'Append-only vital signs with history' },
  { title: 'Triage', icon: 'AlertTriangle', description: 'Color-coded triage workflow & assignment' },
  { title: 'Pharmacy Suite', icon: 'Package', description: 'Formulary, inventory, dispense, invoicing' },
  { title: 'Doctor Scheduling', icon: 'Clock', description: 'Schedules, leaves, daily status, templates' },
  { title: 'RBAC & Roles', icon: 'Shield', description: '165+ permissions across 12 system roles' },
  { title: 'Branding & White-Label', icon: 'Palette', description: 'Custom logos, colors, fonts, themes' },
  { title: 'Dashboards & Reports', icon: 'BarChart3', description: 'KPI widgets, real-time analytics' },
  { title: 'Multi-Language', icon: 'Globe', description: 'English, Tamil, Urdu (RTL-ready)' },
  { title: 'Real-Time Updates', icon: 'Zap', description: 'Socket.io for live queue, token, notifications' }
]

export const BENEFITS = [
  {
    title: 'Operational Efficiency',
    description: 'Replace paper workflows with instant, unified operations.'
  },
  {
    title: 'Reduced Manual Work',
    description: 'Automation for scheduling, inventory, invoicing, and batch allocation (FEFO).'
  },
  {
    title: 'Centralized Records',
    description: 'One source of truth for patients, prescriptions, and pharmacy stock.'
  },
  {
    title: 'Better Patient Experience',
    description: 'Live token queue, self-service scheduling, prescription PDFs.'
  },
  {
    title: 'Scalable Operations',
    description: 'Multi-branch, multi-tenant architecture with per-plan limits.'
  },
  {
    title: 'Compliance-Ready',
    description: 'RBAC audit logs, encrypted credentials, GST invoicing, ABDM consent.'
  }
]

export const FAQS = [
  {
    q: 'Is my data isolated per clinic?',
    a: 'Yes. Every record is scoped by company and isolation is enforced at the database layer. Multi-tenant architecture ensures complete isolation.'
  },
  {
    q: 'Which languages are supported?',
    a: 'English, Tamil, and Urdu (RTL), configurable per clinic. Users can switch languages in-app.'
  },
  {
    q: 'Can I import my existing drug catalog?',
    a: 'Yes. Bulk Excel/CSV import with automatic format detection and row-level error reporting. Upsert by generic name, strength, and form.'
  },
  {
    q: 'Does it support pharmacy billing & GST?',
    a: 'Fully. Invoices with GST breakdown, payments, refunds, insurance fields, and compliance audit trails.'
  },
  {
    q: 'Can I brand it as my own?',
    a: 'Yes. White-label logos, colors, fonts, theme (light/dark), app name, and custom branding throughout the UI.'
  },
  {
    q: 'How are credentials/secrets protected?',
    a: 'SMTP and storage credentials are encrypted with AES-256-GCM in the database. Secrets are never exposed.'
  },
  {
    q: 'Can multiple clinics share one deployment?',
    a: 'Yes. AlbinoLabs is multi-tenant by design. A single deployment securely serves unlimited independent clinics.'
  },
  {
    q: 'What about real-time updates?',
    a: 'Socket.io provides live token queue updates, patient queues, and in-app notifications for appointments and vitals.'
  },
  {
    q: 'Is there an API for integrations?',
    a: 'Yes. RESTful API (~326 endpoints) with Swagger docs. JWT auth, role-based access, and batch operations supported.'
  },
  {
    q: 'Can I try before buying?',
    a: 'Absolutely. Schedule a demo or book a trial to see the full platform in action with your clinic\'s workflows.'
  },
  {
    q: 'What is the onboarding process?',
    a: 'Our onboarding team provides setup, data migration, user training, and 24/7 support. Typical onboarding takes 1-2 weeks depending on clinic size.'
  },
  {
    q: 'Do you offer a free trial?',
    a: 'Yes! All plans include a 30-day free trial with full access. No credit card required. If you like it, you\'re all set. If not, no charge.'
  },
  {
    q: 'Can I migrate my data from my existing system?',
    a: 'Yes. We handle secure data migration from legacy systems. Our team works with you to ensure a smooth transition with zero data loss.'
  },
  {
    q: 'What support and training do you provide?',
    a: 'Email, chat, and phone support available based on your plan. We offer free initial training sessions and comprehensive knowledge base documentation.'
  },
  {
    q: 'Can you develop custom features for our clinic?',
    a: 'Yes. We offer custom development services on Enterprise plans. Our technical team can build tailored solutions for your specific workflows.'
  }
]

export const PRICING_PLANS = [
  {
    name: 'Starter',
    price: '₹4,900',
    period: '/month',
    yearlyPrice: '₹49,000/year',
    maxClinics: 1,
    maxDoctors: 3,
    maxPatients: 100,
    features: [
      'Patient Management',
      'Appointments & Token Queue',
      'EMR & Prescriptions',
      'Vitals & Triage',
      'Pharmacy (Formulary & Operations)',
      'Clinical Templates',
      'Prescription Templates',
      'File Management',
      'Role-Based Access Control',
      'Basic Dashboard',
      'Email & Support'
    ],
    cta: 'Start Free Trial'
  }
]
