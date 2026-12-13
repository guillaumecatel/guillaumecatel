/**
 * Scopes of a variable: the Figma fields whose pickers list it. Primitives get
 * none, so designers pick semantic and component tokens, as the components do.
 */
import type { FigmaVariable } from '@guillaumecatel/design-tokens/figma'

type Scope = VariableScope

/** Scope of a dimension or a number, from the last segment that names it. */
const FLOAT_SCOPES: [RegExp, Scope[]][] = [
  [/(^|\.)[a-z-]*radius(\.|$)/, ['CORNER_RADIUS']],
  [
    /(^|\.)(border-width|[a-z-]*thickness)(\.|$)|^focus(-ring)?\.width/,
    ['STROKE_FLOAT'],
  ],
  [/^(font-size|title\.size)\./, ['FONT_SIZE']],
  [/^(font-weight\.|title\.weight$)/, ['FONT_WEIGHT']],
  [/^line-height\./, ['LINE_HEIGHT']],
  [/(^|\.)opacity(\.|$)/, ['OPACITY']],
  [/^(duration|motion|z|breakpoint|container-query)\./, []],
  [/(^|\.)[a-z-]*(gap|padding[a-z-]*|inset|indent|offset)(\.|$)/, ['GAP']],
  [/^space\./, ['GAP']],
]

export function scopesOf(variable: FigmaVariable, primitive: boolean): Scope[] {
  if (primitive) return []
  switch (variable.type) {
    case 'COLOR':
      return /\.layer-\d+\.color$/.test(variable.id)
        ? ['EFFECT_COLOR']
        : ['ALL_FILLS', 'STROKE_COLOR', 'EFFECT_COLOR']
    case 'STRING':
      return variable.tokenType === 'fontFamily' ? ['FONT_FAMILY'] : []
    case 'FLOAT': {
      const match = FLOAT_SCOPES.find(([pattern]) => pattern.test(variable.id))
      return match ? match[1] : ['WIDTH_HEIGHT']
    }
  }
}
