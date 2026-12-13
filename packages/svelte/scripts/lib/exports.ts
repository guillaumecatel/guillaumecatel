/**
 * `exports` map of the package, as a pure function of its modules: one entry
 * per module of `src/` pointing to its sources, keys sorted like Syncpack
 * sorts them (`sortAz` includes `exports`).
 */
export function exportsMap(
  modules: readonly string[],
): Record<string, unknown> {
  return Object.fromEntries(
    [
      ...modules.map((name): [string, unknown] => {
        const entry = `./src/${name}/index.ts`
        return [`./${name}`, { types: entry, svelte: entry, default: entry }]
      }),
      ['./package.json', './package.json'] as [string, unknown],
    ].sort(([a], [b]) => (a < b ? -1 : 1)),
  )
}

/** Whether two `exports` maps hold the same data, in the same order. */
export const sameExports = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b)
