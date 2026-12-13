/**
 * The demo account: there is no account server behind it. A cookie says it
 * signed out, another who signed in (the forms of `src/actions` write both),
 * a third which notifications it read; the server reads them to render the
 * header.
 */
import { PROVIDERS, type Provider } from './auth'

/** Set while signed out: signed in by default. */
export const SIGNED_OUT_COOKIE = 'signed-out'
/** The member who signed in last: the demo member until then. */
export const MEMBER_COOKIE = 'member'
export const NOTIFICATIONS_COOKIE = 'notifications-read'
export const MAX_AGE = 60 * 60 * 24 * 365

export const NOTIFICATIONS = [
  'new-release',
  'playlist-updated',
  'new-follower',
] as const

export type NotificationId = (typeof NOTIFICATIONS)[number]

const isNotification = (value: string): value is NotificationId =>
  (NOTIFICATIONS as readonly string[]).includes(value)

/** The read notifications, from their cookie: unknown ids are dropped. */
export const parseRead = (value: string | undefined): NotificationId[] =>
  [...new Set(value?.split(',') ?? [])].filter(isNotification)

export const serializeRead = (ids: readonly NotificationId[]) => ids.join(',')

export interface Member {
  name: string
  email: string
  /** The service it signed in with, if not with a password. */
  provider?: Provider
}

/** Signed in by default, before any form. */
export const DEMO_MEMBER: Member = {
  name: 'Jade Carter',
  email: 'jade.carter@example.com',
}

const isProvider = (value: unknown): value is Provider =>
  (PROVIDERS as readonly unknown[]).includes(value)

/** The member, from its cookie (JSON): the demo member if it is unreadable. */
export const parseMember = (value: string | undefined): Member => {
  try {
    const { name, email, provider } = JSON.parse(value ?? '')
    if (typeof name !== 'string' || !name.trim()) return DEMO_MEMBER
    if (typeof email !== 'string') return DEMO_MEMBER
    return { name, email, ...(isProvider(provider) && { provider }) }
  } catch {
    return DEMO_MEMBER
  }
}

export const serializeMember = (member: Member) => JSON.stringify(member)
