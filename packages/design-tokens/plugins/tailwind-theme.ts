/**
 * Terrazzo plugin generating the Tailwind v4 theme of the design system.
 *
 * Why not `@terrazzo/plugin-tailwind`? It writes the *resolved value* of each
 * token in `@theme` (`--color-accent: var(--ds-palette-brand-600)`), so a
 * semantic token is computed once on `:root` and can no longer follow a mode,
 * theme or density applied on a nested element.
 *
 * This plugin maps every Tailwind theme variable to the runtime CSS variable of
 * the token instead, inside `@theme inline`:
 *
 *   --color-accent-solid: var(--ds-color-accent-solid);
 *
 * Utilities then read `var(--ds-…)` directly (`.bg-accent-solid { background-color:
 * var(--ds-color-accent-solid) }`), and `tokens.css` decides the value per
 * `[data-theme]`, `[data-mode]`, `[data-contrast]`, `[data-density]` and
 * `[data-motion]`.
 */
import { readFileSync } from 'node:fs'
import { relative } from 'node:path'

import type { Plugin } from '../lib/plugin'

export interface TailwindNamespace {
  /** Tailwind theme namespace, without dashes (`color`, `spacing`, `text`…). */
  namespace: string
  /** Token ID globs (`*` matches one segment, `**` any number of segments). */
  tokens: string[]
  /** Token ID globs left out of the namespace. */
  exclude?: string[]
  /** Prefix removed from the token ID to build the theme key. */
  strip?: string
  /** Prefix added to the theme key, to avoid collisions between namespaces. */
  prefix?: string
  /**
   * Write the resolved value instead of a `var()` reference. Required where CSS
   * variables are not allowed, such as the breakpoints of media queries.
   */
  literal?: boolean
}

export interface TailwindThemeOptions {
  /** Absolute path of the template. */
  template: string
  /** Comment replaced by the generated theme variables. */
  placeholder?: string
  /**
   * Comment, outside `@theme`, replaced by the utilities completing the
   * composite tokens (the font family of the typography styles).
   */
  utilitiesPlaceholder?: string
  /** Output filename, relative to `outDir`. */
  filename: string
  /** Resolver input used to read the transformed values. */
  input: Record<string, string>
  namespaces: TailwindNamespace[]
}

/** Composite token sub-values mapped to Tailwind's `--text-*--<sub>` convention. */
const TEXT_SUB_VALUES: Record<string, string> = {
  'line-height': '--line-height',
  'letter-spacing': '--letter-spacing',
  'font-weight': '--font-weight',
}

export function globToRegExp(glob: string): RegExp {
  const source = glob
    .split('.')
    .map((segment) =>
      segment === '**'
        ? '.+'
        : segment
            .replace(/[|\\{}()[\]^$+?.]/g, '\\$&')
            .replaceAll('*', '[^.]+'),
    )
    .join('\\.')
  return new RegExp(`^${source}$`)
}

/** `color.surface.default` → `surface`: a trailing `default` is dropped. */
function themeKey(id: string, strip = ''): string {
  const relative = id.startsWith(strip) ? id.slice(strip.length) : id
  return relative
    .split('.')
    .filter(
      (segment, i, all) => !(segment === 'default' && i === all.length - 1),
    )
    .join('-')
}

export default function tailwindTheme(options: TailwindThemeOptions): Plugin {
  const placeholder = options.placeholder ?? '/* @tz-theme */'
  const utilitiesPlaceholder =
    options.utilitiesPlaceholder ?? '/* @tz-utilities */'

  return {
    name: 'guillaumecatel:tailwind-theme',
    enforce: 'post',
    async build({ getTransforms, outputFile, context: { logger } }) {
      const template = readFileSync(options.template, 'utf8')
      for (const expected of [placeholder, utilitiesPlaceholder]) {
        if (!template.includes(expected)) {
          logger.error({
            group: 'plugin',
            label: 'tailwind-theme',
            message: `${options.template}: missing the ${expected} placeholder.`,
          })
        }
      }

      const transforms = getTransforms({ format: 'css', input: options.input })
      const lines: string[] = []
      const utilities: string[] = []

      for (const {
        namespace,
        tokens,
        exclude = [],
        strip,
        prefix = '',
        literal,
      } of options.namespaces) {
        const patterns = tokens.map(globToRegExp)
        const excluded = exclude.map(globToRegExp)
        const matched = transforms
          .filter(
            (t) =>
              patterns.some((pattern) => pattern.test(t.token.id)) &&
              !excluded.some((pattern) => pattern.test(t.token.id)),
          )
          .sort((a, b) =>
            a.token.id.localeCompare(b.token.id, 'en', { numeric: true }),
          )

        if (matched.length === 0) {
          logger.warn({
            group: 'plugin',
            label: 'tailwind-theme',
            message: `--${namespace}-*: ${tokens.join(', ')} matched 0 tokens`,
          })
          continue
        }

        lines.push('', `  /* --${namespace}-* ← ${tokens.join(', ')} */`)
        for (const t of matched) {
          const name = `--${namespace}-${prefix}${themeKey(t.token.id, strip)}`
          const localID = t.localID ?? ''
          if (t.type === 'SINGLE_VALUE') {
            lines.push(`  ${name}: ${literal ? t.value : `var(${localID})`};`)
            continue
          }
          // Composite tokens (typography): font size as the base value, then the
          // sub-values Tailwind understands.
          lines.push(`  ${name}: var(${localID}-font-size);`)
          for (const [sub, suffix] of Object.entries(TEXT_SUB_VALUES)) {
            if (sub in t.value)
              lines.push(`  ${name}${suffix}: var(${localID}-${sub});`)
          }
          // Tailwind has no `--text-*--font-family`: the font family is added to
          // the same utility (`text-label-md`), which Tailwind merges with the
          // one generated from the theme.
          // Same for `text-transform` (uppercase labels).
          const declarations = ['font-family', 'text-transform']
            .filter((property) => property in t.value)
            .map((property) => `  ${property}: var(${localID}-${property});`)
          if (declarations.length > 0) {
            utilities.push(
              `@utility ${name.slice(2)} {\n${declarations.join('\n')}\n}`,
            )
          }
        }
      }

      const header = [
        '/* -------------------------------------------',
        ' *  Autogenerated by ⛋ Terrazzo. DO NOT EDIT!',
        ` *  template: ${relative(process.cwd(), options.template)}`,
        ' * ------------------------------------------- */',
      ].join('\n')

      outputFile(
        options.filename,
        `${header}\n\n${template
          .replace(placeholder, lines.join('\n').trimStart())
          .replace(utilitiesPlaceholder, utilities.join('\n\n'))}`,
      )
    },
  }
}
