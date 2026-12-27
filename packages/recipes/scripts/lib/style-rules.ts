/**
 * Rules of the "design tokens only" style check, as pure functions so they
 * can be tested without Tailwind or the file system. `check-styles.ts` wires
 * them to the style files and to the design system.
 */

/** CSS variables set at runtime (mostly by Ark UI), that styles may read. */
export const RUNTIME_VARS = [
  /^--ds-/,
  /^--(width|height|left|top|x|y|scale|opacity|z-index|depth)$/,
  /^--(reference-width|available-height|available-width)$/,
  /^--(trigger|viewport)-(width|height|x|y)$/,
  /^--(size|thickness|radius|percent)$/,
  /^--(arrow-size|arrow-background|transition-duration|transition-timing-function)$/,
  /^--(thumb-size|range|track|toc-depth|marquee-spacing|slide-from)$/,
  /^--tour-z-index$/,
  // Responsive values of the layout components, set inline (`--layout-gap-md`).
  /^--layout-[a-z]+(-[a-z]+)*(-(sm|md|lg|xl|2xl))?$/,
  // Size of a resized `Shell.Sidebar` or `Shell.Panel`, set inline (or early
  // by the app).
  /^--shell-(sidebar|sidebar-end|panel)-size$/,
  // Height of the `overlay` controls of a `MediaPlayer`, which the captions
  // clear, measured.
  /^--media-player-controls-height$/,
  // Bleeding into the gutters: the gutter of a `Container`, the inset of a
  // content that bleeds (`Section.Content bleed`), which scrollers inside
  // span, and the edges it fades.
  /^--(container-gutter|bleed-inset|section-fade|carousel-inset)$/,
  // Parameters of the template animations (`animate-swap-in`…).
  /^--swap-(scale|rotate-from|rotate-to)$/,
]

/** Literal colors and absolute lengths in arbitrary values. */
const HARD_CODED = [
  /#[0-9a-f]{3,8}\b/i,
  /\b(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|color)\(/i,
  /(?<![\w-])-?\d*\.?\d+(px|rem|em|pt|ch)\b/,
]

/** Utilities with a bare number instead of a token. */
const NUMERIC_UTILITY =
  /(^|:)-?(opacity|z|duration|delay|ring|outline|border(-[xytrblse])?|rounded(-[a-z]+)?|shadow|blur)-[1-9]\d*$/

/**
 * Text colors must be text tokens (`text-fg*`, `text-<tone>-fg`,
 * `text-<tone>-on-solid`…), whose contrast is checked by the design tokens.
 * Background and border tokens have no contrast guarantee as text.
 */
const NON_TEXT_COLOR =
  /(^|:)text-((action|accent|neutral|danger|warning|success|info)-(solid|solid-hover|solid-active|subtle|subtle-hover|border|edge|track|track-loaded)|border(-strong)?|bg-[\w-]+|surface(-[\w-]+)?|control-(bg|bg-hover|bg-disabled|border|border-hover|track)|focus-ring|backdrop)$/

/**
 * Corners follow the role of the element (`control`, `surface`, `element`,
 * `full`), never a step of the theme's radius scale.
 */
const RADIUS_SCALE =
  /(^|:)rounded(-[a-z]{1,2})?-((xs|sm|md|lg|xl|2xl)$|\(--ds-radius-(?!full))/

/**
 * A hairline of one pixel (`h-px`, `w-px`, `border-px`): it ignores the line
 * width of the theme, which may draw its lines thicker.
 */
const HAIRLINE = /(^|:)-?(h|w|min-h|min-w|size|border(-[xytrblse])?)-px$/

/** Markers that are not utilities by themselves. */
const MARKERS = /^(group|peer)(\/[\w-]+)?$/

/** Values of variant props (`size: 'sm'`), not classes. */
const VARIANT_VALUE =
  /\b(variant|tone|size|orientation|height|iconOnly|type)\s*:\s*$/

export interface Candidate {
  candidate: string
  line: number
}

/** Class candidates of a style file's source, with the line they appear on. */
export function candidates(raw: string): Candidate[] {
  const source = raw
    // Comments, kept as blank lines so line numbers stay right.
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '))
    .replace(/\/\/.*$/gm, '')
  const found: Candidate[] = []
  // String literals (quotes and template literals), skipping object keys and
  // imports.
  const literal = /(['`])((?:(?!\1)[^\\]|\\.)*)\1(\s*:)?/g
  for (const match of source.matchAll(literal)) {
    const [, , body = '', isKey] = match
    if (isKey || body.startsWith('.') || body.includes('tailwind-variants'))
      continue
    if (
      VARIANT_VALUE.test(
        source.slice(Math.max(0, match.index - 20), match.index),
      )
    )
      continue
    const line = source.slice(0, match.index).split('\n').length
    const text = body.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, ' ')
    const tokens = text.split(/\s+/).filter(Boolean)
    // A lone word without a dash or a colon is a variant value (`'md'`).
    if (tokens.length === 1 && !/[-:[(]/.test(tokens[0] ?? '')) continue
    for (const candidate of tokens) {
      if (!MARKERS.test(candidate)) found.push({ candidate, line })
    }
  }
  return found
}

/**
 * Problems of a class that compiles: hard-coded values, unknown variables,
 * non-text colors used as text and numbers bypassing the token scales.
 * `definedVars` holds every `--ds-*` variable the tokens define.
 */
export function classErrors(
  candidate: string,
  definedVars: ReadonlySet<string>,
): string[] {
  const errors: string[] = []
  const arbitrary = candidate.match(/\[[^\]]*\]|\([^)]*\)/g) ?? []
  for (const value of arbitrary) {
    if (HARD_CODED.some((pattern) => pattern.test(value))) {
      errors.push('hard-codes a value: use a design token')
    }
    for (const [variable] of value.matchAll(/--[\w-]+/g)) {
      if (!RUNTIME_VARS.some((pattern) => pattern.test(variable))) {
        errors.push(`reads ${variable}, which is not a design token`)
      } else if (variable.startsWith('--ds-') && !definedVars.has(variable)) {
        errors.push(`reads ${variable}, which no token defines`)
      }
    }
  }
  if (NON_TEXT_COLOR.test(candidate)) {
    errors.push(
      'uses a background or border color as text: use a text token (text-fg*, text-<tone>-fg, text-<tone>-on-solid)',
    )
  }
  if (NUMERIC_UTILITY.test(candidate)) {
    errors.push('bypasses the token scale')
  }
  if (HAIRLINE.test(candidate)) {
    errors.push(
      'draws a one-pixel line: use the line width of the theme (--ds-separator-thickness, border)',
    )
  }
  if (RADIUS_SCALE.test(candidate)) {
    errors.push(
      'uses the radius scale: use a role (rounded-control, rounded-surface, rounded-element, rounded-element-sm, rounded-full) or a component token',
    )
  }
  return errors
}

/** Families of component tokens that no style source reads. */
export function unreadFamilies(
  families: readonly string[],
  sources: readonly string[],
): string[] {
  return families.filter(
    (family) => !sources.some((source) => source.includes(`--ds-${family}-`)),
  )
}

/**
 * Properties a class sets, keyed by its variant chain (`hover:`) and the
 * pseudo-element they apply to. Ignored: `@property` rules, Tailwind's internal
 * `--tw-*` variables, `content` (repeated by every `before:`/`after:` class),
 * and values composed through `--tw-*` variables (`text-label-sm` +
 * `tracking-wide` is how Tailwind overrides a letter spacing).
 */
export function declarations(candidate: string, css: string): string[] {
  const chain = candidate.slice(0, candidate.lastIndexOf(':') + 1)
  const keys = new Set<string>()
  const stack: string[] = []
  let buffer = ''
  for (const char of css) {
    if (char === '{') {
      stack.push(buffer.trim())
      buffer = ''
    } else if (char === '}') {
      stack.pop()
      buffer = ''
    } else if (char === ';') {
      const match = /^\s*([a-z-]+)\s*:\s*([\s\S]*)$/.exec(buffer)
      buffer = ''
      if (!match || stack.some((s) => s.startsWith('@property'))) continue
      const [, property = '', value = ''] = match
      if (property.startsWith('--') || property === 'content') continue
      if (value.includes('var(--tw-')) continue
      const pseudo = stack.filter((s) => s.includes('::')).join('')
      keys.add(`${chain}${pseudo}${property}`)
    } else {
      buffer += char
    }
  }
  return [...keys]
}

/** Every combination of the values of a recipe's variants. */
export function combinations(
  variants: Record<string, Record<string, unknown>>,
): Record<string, string | boolean>[] {
  let combos: Record<string, string | boolean>[] = [{}]
  for (const [name, values] of Object.entries(variants)) {
    const keys = Object.keys(values).map((k) =>
      k === 'true' ? true : k === 'false' ? false : k,
    )
    combos = combos.flatMap((combo) =>
      keys.map((k) => ({ ...combo, [name]: k })),
    )
  }
  return combos
}

/**
 * Pairs of classes of one resolved slot that set the same property in the same
 * state: `tailwind-variants/lite` does not merge classes, so the winner would
 * depend on Tailwind's output order. `css[i]` is the CSS of `classes[i]`.
 */
export function conflicts(
  classes: readonly string[],
  css: readonly (string | null | undefined)[],
): { first: string; second: string; property: string }[] {
  const found: { first: string; second: string; property: string }[] = []
  const owners = new Map<string, string>()
  classes.forEach((candidate, i) => {
    for (const key of declarations(candidate, css[i] ?? '')) {
      const other = owners.get(key)
      if (other && other !== candidate) {
        found.push({ first: other, second: candidate, property: key })
      }
      owners.set(key, candidate)
    }
  })
  return found
}

/**
 * Name of the recipe a module exports: `date-picker` exports `datePicker`, and
 * `switch`, a reserved word, `switchRecipe`.
 */
export function recipeName(module: string): string {
  const name = module.replace(/-(\w)/g, (_, letter: string) =>
    letter.toUpperCase(),
  )
  return name === 'switch' ? 'switchRecipe' : name
}
