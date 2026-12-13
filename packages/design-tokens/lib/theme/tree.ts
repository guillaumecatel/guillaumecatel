/** Reads and writes DTCG trees, the content of the `*.tokens.json` files. */

export type TokenTree = { [key: string]: unknown }

/** Files of a theme, by path in its folder: `light/standard.tokens.json`… */
export type ThemeFiles = Record<string, TokenTree>

export interface Token {
  id: string
  /** `$type` of the token or of its closest group. */
  type?: string
  /** `$value`: an alias (`{palette.white}`) is kept as it is. */
  value: unknown
  extensions?: Record<string, unknown>
}

const isTree = (node: unknown): node is TokenTree =>
  typeof node === 'object' && node !== null && !Array.isArray(node)

/** Every token of a tree, with the type it inherits. */
export function tokensOf(
  tree: TokenTree,
  path: string[] = [],
  inherited?: string,
): Token[] {
  const type = (tree.$type as string | undefined) ?? inherited
  if ('$value' in tree) {
    return [
      {
        id: path.join('.'),
        type,
        value: tree.$value,
        extensions: tree.$extensions as Token['extensions'],
      },
    ]
  }
  return Object.entries(tree).flatMap(([key, child]) =>
    key.startsWith('$') || !isTree(child)
      ? []
      : tokensOf(child, [...path, key], type),
  )
}

/** The token or group at an ID; throws when the theme does not define it. */
export function nodeAt(tree: TokenTree, id: string): TokenTree {
  let node: unknown = tree
  for (const key of id.split('.')) {
    node = isTree(node) ? node[key] : undefined
  }
  if (!isTree(node)) throw new Error(`Unknown token: ${id}`)
  return node
}

/** ID an alias points to (`{palette.white}` → `palette.white`). */
export const aliasId = (value: unknown): string | undefined =>
  typeof value === 'string' ? /^\{([^{}]+)\}$/.exec(value)?.[1] : undefined

/** Values by ID, following the aliases. */
export function resolveTokens(trees: readonly TokenTree[]) {
  const values = new Map<string, unknown>()
  for (const tree of trees) {
    for (const { id, value } of tokensOf(tree)) values.set(id, value)
  }
  return (id: string): unknown => {
    const seen = new Set<string>()
    let current = id
    for (;;) {
      if (seen.has(current)) throw new Error(`Circular alias: ${id}`)
      seen.add(current)
      if (!values.has(current)) throw new Error(`Unknown token: ${current}`)
      const value = values.get(current)
      const next = aliasId(value)
      if (!next) return value
      current = next
    }
  }
}

const LINE_WIDTH = 80

/** JSON laid out like the sources of the repository (Biome's formatter). */
export function formatJson(value: unknown): string {
  const print = (node: unknown, indent: string, column: number): string => {
    if (Array.isArray(node)) {
      if (node.length === 0) return '[]'
      if (node.every((item) => typeof item !== 'object' || item === null)) {
        const line = `[${node.map((item) => JSON.stringify(item)).join(', ')}]`
        // One more column for the comma that may follow.
        if (column + line.length < LINE_WIDTH) return line
      }
      const items = node.map(
        (item) => `${indent}  ${print(item, `${indent}  `, indent.length + 2)}`,
      )
      return `[\n${items.join(',\n')}\n${indent}]`
    }
    if (!isTree(node)) return JSON.stringify(node)
    // JavaScript moves the steps of a ramp (`50`, `100`…) before the other keys:
    // the type and the description come first again.
    const keys = Object.keys(node)
    const ordered = /^\d+$/.test(keys[0] ?? '')
      ? [
          ...keys.filter((key) => key.startsWith('$')),
          ...keys.filter((key) => !key.startsWith('$')),
        ]
      : keys
    const entries = ordered.map((key) => {
      const child = node[key]
      const start = `${indent}  ${JSON.stringify(key)}: `
      return start + print(child, `${indent}  `, start.length)
    })
    return entries.length ? `{\n${entries.join(',\n')}\n${indent}}` : '{}'
  }
  return `${print(value, '', 0)}\n`
}
