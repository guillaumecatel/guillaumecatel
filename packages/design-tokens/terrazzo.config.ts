import { defineConfig } from '@terrazzo/cli'
import css, { type Permutation } from '@terrazzo/plugin-css'
import js from '@terrazzo/plugin-js'

import { fluidTransform } from './lib/fluid'
import {
  contrastIds,
  DEFAULT_INPUT,
  modifiers,
  owners,
  type Scheme,
  STANDARD_CONTRAST,
  schemes,
  VAR_PREFIX,
} from './lib/resolver'
import figmaPlugin from './plugins/figma'
import modifiersPlugin from './plugins/modifiers'
import sourcesPlugin from './plugins/sources' // template:only repository
import tailwindTheme from './plugins/tailwind-theme'

/**
 * CSS output strategy
 * -------------------
 * Every token becomes a `--ds-*` custom property. Each choice has its own data
 * attribute, so they combine freely without generating every permutation:
 *
 *   <html data-theme="bauhaus" data-mode="dark" data-contrast="high">
 *
 * A *mode root* is any element carrying `data-mode` (the `<html>` element by
 * default). The other attributes go on a mode root or on one of its ancestors.
 *
 * - `:root` holds the primitives and the default theme.
 * - `[data-<modifier>="<context>"]` overrides the tokens owned by a context.
 * - A mode is a complete block; high and low contrast only repeat the tokens
 *   they change, with a more specific selector.
 * - Density and motion read the theme, so the last word is theirs: a compact
 *   page stays compact and reduced motion stays still in every theme.
 * - Semantic and component tokens are aliases (`var()`): they are declared
 *   again on every mode root so they resolve against the closest attributes.
 * - Without `data-mode`, `data-contrast` or `data-motion`, the root follows
 *   `prefers-color-scheme`, `prefers-contrast` and `prefers-reduced-motion`.
 *   Each one is independent: choosing a mode keeps the contrast of the system.
 */
const block =
  (selector: string, extra = '') =>
  (contents: string) =>
    `${selector} {\n${extra}  ${contents}\n}`

const media =
  (query: string, selector: string, extra = '') =>
  (contents: string) =>
    `${query} {\n  ${selector} {\n${extra}    ${contents}\n  }\n}`

/** A choice, and the mode roots inside it that do not choose for themselves. */
const inherited = (modifier: 'density' | 'motion', selector: string) =>
  `${selector},\n${selector} [data-mode]:not([data-${modifier}])`

const variableName = (id: string) =>
  `--${VAR_PREFIX}-${id.replaceAll('.', '-')}`

/** A root following the system for its mode. */
const SYSTEM_MODE = ':root:not([data-mode])'

/** Media query of a mode, when nothing chooses it: light is the default. */
const PREFERS_MODE: Record<string, string> = {
  light: '(not (prefers-color-scheme: dark))',
  dark: '(prefers-color-scheme: dark)',
}

/** Media query of a contrast level. */
const PREFERS_CONTRAST: Record<string, string> = {
  high: '(prefers-contrast: more)',
  low: '(prefers-contrast: less)',
}

/**
 * Blocks of a high or low contrast: chosen with `data-contrast` or asked by the
 * system, for a mode chosen with `data-mode` or asked by the system.
 */
function contrastPermutations(scheme: Scheme): Permutation[] {
  const { name, mode, contrast } = scheme
  const input = { ...DEFAULT_INPUT, scheme: name }
  const include = contrastIds(scheme)
  const modeRoot = `[data-mode="${mode}"]`
  const chosen = `[data-contrast="${contrast}"]`
  const unset = ':root:not([data-contrast])'
  const prefersContrast = PREFERS_CONTRAST[contrast]
  const prefersMode = PREFERS_MODE[mode]
  if (!prefersContrast || !prefersMode)
    throw new Error(`No system preference for the scheme "${name}"`)

  return [
    {
      input,
      include,
      prepare: block(
        `${modeRoot}${chosen},\n${chosen} ${modeRoot}:not([data-contrast])`,
      ),
    },
    {
      input,
      include,
      prepare: media(`@media ${prefersMode}`, `${SYSTEM_MODE}${chosen}`),
    },
    {
      input,
      include,
      prepare: media(
        `@media ${prefersContrast}`,
        `${unset}${modeRoot},\n  ${unset} ${modeRoot}:not([data-contrast])`,
      ),
    },
    {
      input,
      include,
      prepare: media(
        `@media ${prefersContrast} and ${prefersMode}`,
        `${unset}:not([data-mode])`,
      ),
    },
  ]
}

const standardSchemes = schemes.filter((s) => s.contrast === STANDARD_CONTRAST)

const permutations: Permutation[] = [
  {
    input: DEFAULT_INPUT,
    include: [...owners.foundation, ...owners.theme],
    prepare: block(':root'),
  },
  // Modifier contexts. The default context is repeated so it can be restored on
  // a nested element (`data-mode="light"` inside a dark page).
  ...modifiers.theme.map((theme) => ({
    input: { ...DEFAULT_INPUT, theme },
    include: owners.theme,
    prepare: block(`[data-theme="${theme}"]`),
  })),
  // Density and motion read the values of the theme: like the aliases below,
  // they are declared again on every mode root.
  {
    input: DEFAULT_INPUT,
    include: [...owners.density, ...owners.motion],
    prepare: block(':root,\n[data-mode]'),
  },
  ...(['density', 'motion'] as const).flatMap((modifier) =>
    modifiers[modifier].map((context) => ({
      input: { ...DEFAULT_INPUT, [modifier]: context },
      include: owners[modifier],
      prepare: block(inherited(modifier, `[data-${modifier}="${context}"]`)),
    })),
  ),
  // Modes, in standard contrast.
  ...standardSchemes.map(({ name, mode }) => ({
    input: { ...DEFAULT_INPUT, scheme: name },
    include: owners.scheme,
    prepare: block(
      name === DEFAULT_INPUT.scheme
        ? `:root,\n[data-mode="${mode}"]`
        : `[data-mode="${mode}"]`,
      `  color-scheme: ${mode};\n`,
    ),
  })),
  // System preferences, when no explicit choice was made.
  {
    input: { ...DEFAULT_INPUT, scheme: 'dark' },
    include: owners.scheme,
    prepare: media(
      `@media ${PREFERS_MODE.dark}`,
      SYSTEM_MODE,
      '    color-scheme: dark;\n',
    ),
  },
  // High and low contrast of each mode.
  ...schemes
    .filter((s) => s.contrast !== STANDARD_CONTRAST)
    .flatMap(contrastPermutations),
  {
    input: { ...DEFAULT_INPUT, motion: 'reduced' },
    include: owners.motion,
    prepare: media(
      '@media (prefers-reduced-motion: reduce)',
      inherited('motion', ':root:not([data-motion])'),
    ),
  },
  // Aliases, declared on every mode root.
  {
    input: DEFAULT_INPUT,
    include: [...owners.semantic, ...owners.components],
    prepare: block(':root,\n[data-mode]'),
  },
]

export default defineConfig({
  tokens: ['src/tokens.resolver.json'],
  outDir: './dist/',
  plugins: [
    css({
      filename: 'tokens.css',
      variableName: (token) => variableName(token.id),
      // Fluid typography: `clamp()` font sizes (lib/fluid.ts).
      transform: fluidTransform(variableName),
      permutations,
    }),
    tailwindTheme({
      template: new URL('./src/tailwind.template.css', import.meta.url)
        .pathname,
      filename: 'tokens.tailwind.css',
      input: DEFAULT_INPUT,
      namespaces: [
        { namespace: 'color', tokens: ['color.**'], strip: 'color.' },
        {
          namespace: 'spacing',
          tokens: ['space.*'],
          // `none` would shadow Tailwind keywords: `max-h-none` would be 0.
          // `m-0`, `p-0`… use the structural `--spacing-0` of the template.
          exclude: ['space.none'],
          strip: 'space.',
        },
        { namespace: 'spacing', tokens: ['size.**'], strip: 'size.' },
        { namespace: 'spacing', tokens: ['inset.*'], strip: '' },
        // `max-w-layout-md`: without the prefix, `max-w-md` would resolve to the
        // `md` spacing, which Tailwind checks first.
        {
          namespace: 'container',
          tokens: ['layout-width.*'],
          strip: 'layout-width.',
          prefix: 'layout-',
        },
        { namespace: 'radius', tokens: ['radius.*'], strip: 'radius.' },
        // The roles of the corner rule: `rounded-control`, `rounded-surface`,
        // `rounded-element`, `rounded-element-sm`.
        ...['control', 'surface', 'element'].map((role) => ({
          namespace: 'radius',
          tokens: [`${role}.radius`, `${role}.radius-*`],
          strip: `${role}.radius`,
          prefix: role,
        })),
        { namespace: 'shadow', tokens: ['shadow.*'], strip: 'shadow.' },
        { namespace: 'font', tokens: ['font-family.*'], strip: 'font-family.' },
        {
          namespace: 'font-weight',
          tokens: ['font-weight.*'],
          strip: 'font-weight.',
        },
        { namespace: 'text', tokens: ['typography.**'], strip: 'typography.' },
        {
          namespace: 'leading',
          tokens: ['line-height.*'],
          strip: 'line-height.',
        },
        {
          namespace: 'tracking',
          tokens: ['letter-spacing.*'],
          strip: 'letter-spacing.',
        },
        { namespace: 'ease', tokens: ['easing.*'], strip: 'easing.' },
        // Container queries: `@container` on a parent, `@md:` on its children.
        {
          namespace: 'container',
          tokens: ['container-query.*'],
          strip: 'container-query.',
          literal: true,
        },
        {
          namespace: 'breakpoint',
          tokens: ['breakpoint.*'],
          strip: 'breakpoint.',
          literal: true,
        },
      ],
    }),
    modifiersPlugin({ filename: 'modifiers.js' }),
    figmaPlugin({ filename: 'figma.js' }),
    sourcesPlugin({ filename: 'sources.js' }), // template:only repository
    js({
      filename: 'tokens.js',
      // `aliasOf` lets the documentation show which token each one references.
      properties: ['$type', '$value', '$description', '$deprecated', 'aliasOf'],
      // Every theme, scheme and density; motion only changes durations.
      contexts: {
        theme: modifiers.theme,
        scheme: modifiers.scheme,
        density: modifiers.density,
        motion: [DEFAULT_INPUT.motion],
      },
    }),
  ],
  lint: {
    build: { enabled: true },
    rules: {
      'core/valid-color': 'error',
      // `em` is for `letter-spacing.*` only: the Figma export rejects it elsewhere.
      'core/valid-dimension': ['error', { allowedUnits: ['px', 'rem', 'em'] }],
      'core/valid-font-family': 'error',
      'core/valid-font-weight': 'error',
      'core/valid-duration': 'error',
      'core/valid-cubic-bezier': 'error',
      'core/valid-number': 'error',
      'core/valid-link': 'error',
      'core/valid-boolean': 'error',
      'core/valid-string': 'error',
      'core/valid-stroke-style': 'error',
      'core/valid-border': 'error',
      'core/valid-transition': 'error',
      'core/valid-shadow': 'error',
      'core/valid-gradient': 'error',
      'core/valid-typography': 'error',
      'core/consistent-naming': ['error', { format: 'kebab-case' }],
      // Contrast is checked by `scripts/check-tokens.ts` for every theme and
      // scheme: Terrazzo's `a11y/min-contrast` only sees the default permutation.
    },
  },
})
