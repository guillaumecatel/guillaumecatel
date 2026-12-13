/** Who a project belongs to: the shape of `meta.json`, read by the generators. */
export interface Identity {
  /** Name of the repository, in kebab-case. */
  name: string
  /** Scope of the packages, with its `@`. */
  scope: string
  author: string
  email: string
  website: string
  repository: string
  license: string
}

const escapeRegExp = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const host = (url: string) => new URL(url).host
/** `owner/name`, as in the addresses of the badges. */
const slug = (url: string) => new URL(url).pathname.slice(1)

/** Writes the names of `to` in place of those of `from`. */
export function renamer(from: Identity, to: Identity) {
  // The longest first: a name is also part of the address.
  const names: [string, string][] = [
    [from.repository, to.repository],
    [slug(from.repository), slug(to.repository)],
    [from.email, to.email],
    [from.website, to.website],
    [host(from.website), host(to.website)],
    [from.author, to.author],
    [from.scope, to.scope],
    [from.name, to.name],
  ]
  const replacements = new Map(names.toReversed())
  const pattern = new RegExp(
    names.map(([name]) => escapeRegExp(name)).join('|'),
    'g',
  )
  return (text: string) =>
    text.replace(pattern, (name) => replacements.get(name) ?? name)
}

const KEBAB_CASE = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/

/** What is wrong with an identity, one sentence per field. */
export function identityErrors({
  name,
  scope,
  author,
  email,
  ...urls
}: Identity) {
  const errors: string[] = []
  if (!KEBAB_CASE.test(name))
    errors.push(`name: "${name}" is not in kebab-case`)
  if (!scope.startsWith('@') || !KEBAB_CASE.test(scope.slice(1))) {
    errors.push(`scope: "${scope}" is not like "@my-project"`)
  }
  if (!author.trim()) errors.push('author: missing')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push(`email: "${email}" is not an address`)
  }
  for (const field of ['website', 'repository'] as const) {
    if (!/^https?:\/\/[^\s/]+/.test(urls[field]) || urls[field].endsWith('/')) {
      errors.push(
        `${field}: "${urls[field]}" is not an address without a final /`,
      )
    }
  }
  return errors
}
