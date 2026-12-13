/**
 * Content of the SaaS landing page example. Orbitale is a fictional product;
 * every company and person below is made up.
 */
import type { LucideIcon } from '@lucide/svelte'
import ChartColumnIcon from '@lucide/svelte/icons/chart-column'
import CheckIcon from '@lucide/svelte/icons/check'
import FlagIcon from '@lucide/svelte/icons/flag'
import GlobeIcon from '@lucide/svelte/icons/globe'
import LinkIcon from '@lucide/svelte/icons/link'
import PlugIcon from '@lucide/svelte/icons/plug'
import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw'
import ShieldCheckIcon from '@lucide/svelte/icons/shield-check'
import ZapIcon from '@lucide/svelte/icons/zap'

import { m } from '../../../translations/messages.js'

/** A message, read in the current locale when called. */
export type Message = () => string

export const PRODUCT = {
  name: 'Orbitale',
  url: 'https://orbitale.example',
  title: m.landing_meta_title,
  description: m.landing_meta_description,
  image: 'https://orbitale.example/og-image.png',
} as const

export const NAVIGATION = [
  { href: '#features', label: m.landing_nav_features },
  { href: '#customers', label: m.landing_nav_customers },
  { href: '#pricing', label: m.landing_nav_pricing },
  { href: '#faq', label: m.landing_nav_faq },
] as const

export interface Customer {
  name: string
  /** Filled 32×32 mark drawn before the wordmark. */
  mark: string
}

/** Fictional customers, drawn as inline SVG logos. */
export const CUSTOMERS: Customer[] = [
  { name: 'Halden', mark: 'M2 27 12 7l6 11 4-6 8 15Z' },
  {
    name: 'Brightmoor',
    mark: 'M16 8a9 9 0 0 1 9 9H7a9 9 0 0 1 9-9ZM4 21h24v3H4Zm4 5h16v3H8Z',
  },
  { name: 'Kestrel Labs', mark: 'M2 22 16 6l14 16h-7l-7-8-7 8Z' },
  {
    name: 'Osterby',
    mark: 'M16 3 28 10v12L16 29 4 22V10Zm0 7-6 3.5v5L16 22l6-3.5v-5Z',
  },
  { name: 'Parcival', mark: 'M4 5h24v6H4Zm0 8h17v6H4Zm0 8h10v6H4Z' },
  { name: 'Lumen & Co', mark: 'M16 2l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z' },
]

export interface Feature {
  icon: LucideIcon
  title: Message
  description: Message
}

export const FEATURES: [Feature, ...Feature[]] = [
  {
    icon: RefreshCwIcon,
    title: m.landing_feature_reconciliation,
    description: m.landing_feature_reconciliation_description,
  },
  {
    icon: CheckIcon,
    title: m.landing_feature_approvals,
    description: m.landing_feature_approvals_description,
  },
  {
    icon: ChartColumnIcon,
    title: m.landing_feature_reporting,
    description: m.landing_feature_reporting_description,
  },
  {
    icon: GlobeIcon,
    title: m.landing_feature_entities,
    description: m.landing_feature_entities_description,
  },
  {
    icon: PlugIcon,
    title: m.landing_feature_integrations,
    description: m.landing_feature_integrations_description,
  },
  {
    icon: ShieldCheckIcon,
    title: m.landing_feature_security,
    description: m.landing_feature_security_description,
  },
]

export const STATS = [
  { value: m.landing_stat_close_value, label: m.landing_stat_close },
  { value: m.landing_stat_hours_value, label: m.landing_stat_hours },
  { value: m.landing_stat_teams_value, label: m.landing_stat_teams },
] as const

export interface Testimonial {
  quote: Message
  name: string
  role: Message
  initials: string
}

export const TESTIMONIALS: [Testimonial, ...Testimonial[]] = [
  {
    quote: m.landing_testimonial_ines,
    name: 'Inès Marchal',
    role: m.landing_testimonial_ines_role,
    initials: 'IM',
  },
  {
    quote: m.landing_testimonial_tomas,
    name: 'Tomás Okafor',
    role: m.landing_testimonial_tomas_role,
    initials: 'TO',
  },
  {
    quote: m.landing_testimonial_sanna,
    name: 'Sanna Lindqvist',
    role: m.landing_testimonial_sanna_role,
    initials: 'SL',
  },
]

export type Billing = 'monthly' | 'yearly'

export interface Plan {
  id: string
  name: Message
  description: Message
  /** Price per month, by billing period; `null` for a quote. */
  price: Record<Billing, number> | null
  features: Message[]
  cta: Message
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: m.landing_plan_starter,
    description: m.landing_plan_starter_description,
    price: { monthly: 49, yearly: 39 },
    features: [
      m.landing_plan_feature_users_3,
      m.landing_plan_feature_entity_1,
      m.landing_plan_feature_reconciliation,
      m.landing_plan_feature_reports,
    ],
    cta: m.landing_start_trial,
  },
  {
    id: 'growth',
    name: m.landing_plan_growth,
    description: m.landing_plan_growth_description,
    price: { monthly: 149, yearly: 119 },
    features: [
      m.landing_plan_feature_users_20,
      m.landing_plan_feature_entities_3,
      m.landing_feature_approvals,
      m.landing_plan_feature_budgets,
      m.landing_plan_feature_support,
    ],
    cta: m.landing_start_trial,
    featured: true,
  },
  {
    id: 'enterprise',
    name: m.landing_plan_enterprise,
    description: m.landing_plan_enterprise_description,
    price: null,
    features: [
      m.landing_plan_feature_unlimited,
      m.landing_plan_feature_sso,
      m.landing_plan_feature_custom,
      m.landing_plan_feature_manager,
    ],
    cta: m.landing_talk_to_sales,
  },
]

export const FAQ = [
  {
    value: 'trial',
    question: m.landing_faq_trial,
    answer: m.landing_faq_trial_answer,
  },
  {
    value: 'migration',
    question: m.landing_faq_migration,
    answer: m.landing_faq_migration_answer,
  },
  {
    value: 'security',
    question: m.landing_faq_security,
    answer: m.landing_faq_security_answer,
  },
  {
    value: 'cancel',
    question: m.landing_faq_cancel,
    answer: m.landing_faq_cancel_answer,
  },
] as const

export const FOOTER = [
  {
    id: 'product',
    title: m.landing_footer_product,
    links: [
      { id: 'features', label: m.landing_nav_features },
      { id: 'integrations', label: m.nav_integrations },
      { id: 'pricing', label: m.landing_nav_pricing },
      { id: 'changelog', label: m.nav_changelog },
    ],
  },
  {
    id: 'company',
    title: m.landing_footer_company,
    links: [
      { id: 'about', label: m.nav_about },
      { id: 'customers', label: m.landing_nav_customers },
      { id: 'careers', label: m.nav_careers },
      { id: 'press', label: m.nav_press },
    ],
  },
  {
    id: 'resources',
    title: m.landing_footer_resources,
    links: [
      { id: 'documentation', label: m.landing_footer_documentation },
      { id: 'guides', label: m.nav_guides },
      { id: 'security', label: m.landing_footer_security },
      { id: 'status', label: m.landing_footer_status },
    ],
  },
] as const

export const STEPS: {
  icon: LucideIcon
  title: Message
  description: Message
}[] = [
  {
    icon: LinkIcon,
    title: m.landing_step_connect,
    description: m.landing_step_connect_description,
  },
  {
    icon: ZapIcon,
    title: m.landing_step_automate,
    description: m.landing_step_automate_description,
  },
  {
    icon: FlagIcon,
    title: m.landing_step_close,
    description: m.landing_step_close_description,
  },
]
