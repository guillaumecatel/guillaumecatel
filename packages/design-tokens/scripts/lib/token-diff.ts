/**
 * Comparison of two token builds and its Markdown report, as pure functions
 * so they can be tested with in-memory resolvers. `diff-tokens.ts` loads the
 * builds and prints the report.
 */

export type TokenSet = Record<
  string,
  { $type: string; $value: unknown; aliasOf?: string }
>

export interface Resolver {
  apply(input: Record<string, string>): TokenSet | undefined
  listPermutations(): Record<string, string>[]
}

export interface TokenDiff {
  added: Set<string>
  removed: Set<string>
  /** Changed tokens: `before → after` per permutation (`scheme=dark, …`). */
  changed: Map<string, Map<string, string>>
  /** Number of permutations of the head build. */
  permutations: number
}

/** Inputs of a permutation, as a stable `name=value, …` key. */
export const inputKey = (input: Record<string, string>) =>
  Object.entries(input)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join(', ')

/** Value as written in the source: the alias when there is one. */
const show = (token: TokenSet[string]) =>
  token.aliasOf ? `{${token.aliasOf}}` : JSON.stringify(token.$value)

/**
 * Compares every permutation of the head build with the base permutation
 * sharing its inputs (a new modifier falls back to the base default).
 */
export function diffTokens(base: Resolver, head: Resolver): TokenDiff {
  const headPermutations = head.listPermutations()
  const baseModifiers = new Set(
    base.listPermutations().flatMap((p) => Object.keys(p)),
  )
  const added = new Set<string>()
  const removed = new Set<string>()
  const changed = new Map<string, Map<string, string>>()

  for (const input of headPermutations) {
    const headSet = head.apply(input) ?? {}
    const baseSet =
      base.apply(input) ??
      base.apply(
        Object.fromEntries(
          Object.entries(input).filter(([name]) => baseModifiers.has(name)),
        ),
      ) ??
      {}
    for (const [id, headToken] of Object.entries(headSet)) {
      const baseToken = baseSet[id]
      if (!baseToken) added.add(id)
      else if (show(baseToken) !== show(headToken)) {
        const byInput = changed.get(id) ?? new Map<string, string>()
        byInput.set(inputKey(input), `${show(baseToken)} → ${show(headToken)}`)
        changed.set(id, byInput)
      }
    }
    for (const id of Object.keys(baseSet)) if (!(id in headSet)) removed.add(id)
  }
  return { added, removed, changed, permutations: headPermutations.length }
}

/** Names of the style files reading a token directly (`--ds-<id>`). */
export function readersOf(
  id: string,
  styleFiles: readonly { name: string; source: string }[],
): string[] {
  const variable = `--ds-${id.replaceAll('.', '-')}`
  const pattern = new RegExp(`${variable}(?![\\w-])`)
  return [
    ...new Set(
      styleFiles
        .filter((file) => pattern.test(file.source))
        .map((file) => file.name),
    ),
  ].sort()
}

/** Markdown report of a diff, for a pull request comment. */
export function renderReport(
  { added, removed, changed, permutations }: TokenDiff,
  readers: (id: string) => string[] = () => [],
): string {
  const lines: string[] = ['## Design tokens diff', '']
  if (!added.size && !removed.size && !changed.size) {
    lines.push('No token changes.')
    return lines.join('\n')
  }
  lines.push(
    `**${added.size}** added · **${changed.size}** changed · **${removed.size}** removed`,
    '',
  )
  if (removed.size) {
    lines.push(
      '### ⚠️ Removed (breaking)',
      '',
      'Applications referencing these tokens (`--ds-*`, Tailwind utilities, `tokens.js`) will break: plan a major version.',
      '',
    )
    for (const id of [...removed].sort()) {
      const used = readers(id)
      lines.push(
        `- \`${id}\`${used.length ? ` — still read by ${used.join(', ')}` : ''}`,
      )
    }
    lines.push('')
  }
  if (changed.size) {
    lines.push(
      '### Changed',
      '',
      '| Token | Value | Read by |',
      '| --- | --- | --- |',
    )
    for (const [id, byInput] of [...changed].sort(([a], [b]) =>
      a.localeCompare(b),
    )) {
      const values = [...new Set(byInput.values())]
      // The same change everywhere is shown once.
      const value =
        values.length === 1 && byInput.size === permutations
          ? values[0]
          : [...byInput].map(([input, v]) => `${input}: ${v}`).join('<br>')
      lines.push(`| \`${id}\` | ${value} | ${readers(id).join(', ') || '—'} |`)
    }
    lines.push('')
  }
  if (added.size) {
    lines.push('### Added', '')
    for (const id of [...added].sort()) lines.push(`- \`${id}\``)
    lines.push('')
  }
  lines.push(
    '_Semantic tokens are read through Tailwind utilities and component tokens: a change to `color.*`, `control.*` or `typography.*` affects every component using them._',
  )
  return lines.join('\n')
}
