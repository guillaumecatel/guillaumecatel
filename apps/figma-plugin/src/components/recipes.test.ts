/**
 * The Figma components must follow the code: their colors are compared with
 * the compound variants of the recipes of `@guillaumecatel/recipes`.
 */
import { describe, expect, test } from 'bun:test'

import { figmaTokens } from '@guillaumecatel/design-tokens/figma'
import { button as buttonRecipe } from '@guillaumecatel/recipes/shared'

import { BUTTON_AXES, BUTTON_COLORS, type ButtonColors } from './button'

/** Tailwind color key → token ID: `accent-solid` → `color.accent.solid`. */
const colorTokens = new Map(
  figmaTokens.variables
    .filter((v) => v.id.startsWith('color.'))
    .map((v) => [
      v.id
        .slice('color.'.length)
        .replaceAll('.', '-')
        .replace(/-default$/, ''),
      v.id,
    ]),
)

const token = (key: string | undefined) => {
  if (!key || key === 'transparent') return undefined
  const id = colorTokens.get(key)
  if (!id) throw new Error(`no color token for "${key}"`)
  return id
}

/** Colors set by the classes of a compound variant. */
function colorsOf(classes: string): ButtonColors {
  const find = (pattern: RegExp) =>
    classes
      .split(/\s+/)
      .find((c) => pattern.test(c))
      ?.replace(pattern, '')
  const colors: ButtonColors = {
    bg: token(find(/^bg-/)),
    fg: token(find(/^text-/)) ?? '',
    border: token(find(/^border-/)),
    hover: token(find(/^hover:bg-/)),
    active: token(find(/^active:bg-/)),
  }
  return Object.fromEntries(
    Object.entries(colors).filter(([, value]) => value !== undefined),
  ) as unknown as ButtonColors
}

describe('Button', () => {
  const compounds = buttonRecipe.compoundVariants as {
    variant?: string
    tone?: string
    class: string
  }[]

  for (const variant of BUTTON_AXES.variant) {
    for (const tone of BUTTON_AXES.tone) {
      test(`${variant} ${tone} uses the recipe's colors`, () => {
        const compound = compounds.find(
          (c) => c.variant === variant && c.tone === tone,
        )
        expect(compound).toBeDefined()
        expect(BUTTON_COLORS[variant][tone]).toEqual(
          colorsOf(compound?.class ?? ''),
        )
      })
    }
  }

  test('covers every variant and tone of the recipe', () => {
    const variants = buttonRecipe.variants as Record<string, object>
    expect(Object.keys(variants.variant ?? {})).toEqual([
      ...BUTTON_AXES.variant,
    ])
    expect(Object.keys(variants.tone ?? {})).toEqual([...BUTTON_AXES.tone])
    expect(Object.keys(variants.size ?? {})).toEqual([...BUTTON_AXES.size])
  })
})
