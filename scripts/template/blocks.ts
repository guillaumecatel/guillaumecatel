/**
 * Blocks of a shared file that depend on a choice, marked in its comments:
 *
 *     // template:if theme:mondrian
 *     …
 *     // template:end
 *
 *     'fr', // template:only locale:fr
 *
 * A project keeps the blocks whose condition holds, without the markers. The
 * conditions: `part:<name>`, `theme:<name>`, `locale:<name>`, `themes:all`, and
 * `repository` for what only concerns this repository.
 */
const START = /(?:<!--|\/\*|\/\/|#)\s*template:if (\S+)/
const END = /(?:<!--|\/\*|\/\/|#)\s*template:end\b/
/** The comment at the end of a line, whatever the language. */
const ONLY =
  /\s*(?:<!--|\{\/\*|\/\*|\/\/|#)\s*template:only (\S+?)\s*(?:-->|\*\/\}|\*\/)?(?=\s*(?:\||$))/

export type Holds = (condition: string) => boolean

export function applyBlocks(text: string, holds: Holds, file = 'text') {
  if (!text.includes('template:')) return text
  const kept: string[] = []
  let block: { keep: boolean; line: number } | undefined

  for (const [index, line] of text.split('\n').entries()) {
    const start = START.exec(line)
    if (start?.[1]) {
      if (block) throw new Error(`${file}:${index + 1}: nested template:if`)
      block = { keep: holds(start[1]), line: index + 1 }
      continue
    }
    if (END.test(line)) {
      if (!block) throw new Error(`${file}:${index + 1}: template:end alone`)
      block = undefined
      continue
    }
    if (block && !block.keep) continue
    const only = ONLY.exec(line)
    if (only?.[1] && !holds(only[1])) continue
    kept.push(only ? line.replace(ONLY, '') : line)
  }
  if (block) throw new Error(`${file}:${block.line}: template:if never ends`)
  // A block left out between two blank lines leaves only one.
  return kept.join('\n').replace(/\n{3,}/g, '\n\n')
}
