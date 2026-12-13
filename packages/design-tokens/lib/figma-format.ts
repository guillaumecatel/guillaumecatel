/**
 * Format of `dist/figma.js`, the tokens as Figma variables and styles. Types
 * only: `plugins/figma.ts` copies this file as `dist/figma.d.ts`.
 */

export type FigmaVariableType = 'COLOR' | 'FLOAT' | 'STRING'

export interface FigmaRGBA {
  r: number
  g: number
  b: number
  a: number
}

export type FigmaValue =
  | { type: 'ALIAS'; id: string }
  | { type: 'COLOR'; value: FigmaRGBA }
  | { type: 'FLOAT'; value: number }
  | { type: 'STRING'; value: string }

export interface FigmaCollection {
  /** Collection name in Figma. */
  name: string
  /** Modifier whose contexts are the modes, if any. */
  modifier?: string
  /** Mode names, default first. */
  modes: string[]
}

export interface FigmaVariable {
  /** Token ID (`color.accent.solid`), or a generated ID for shadow colors. */
  id: string
  /** Variable name in Figma (`color/accent/solid`). */
  name: string
  collection: string
  type: FigmaVariableType
  /** DTCG type of the token (`dimension`, `fontWeight`…). */
  tokenType: string
  description: string
  /** CSS variable of the token, shown in Dev Mode (`--ds-color-accent-solid`). */
  cssVariable?: string
  /** Value of every mode of the collection. */
  values: Record<string, FigmaValue>
}

/** A field of a text style: bound to a variable, or a raw value. */
export interface FigmaTextField<T> {
  variable?: string
  value: T
}

export interface FigmaTextStyle {
  id: string
  /** Style name in Figma (`label/md`). */
  name: string
  description: string
  fontFamily: FigmaTextField<string>
  fontSize: FigmaTextField<number>
  fontWeight: FigmaTextField<number>
  /** In `em` (`-0.04`): Figma variables can only bind pixels. */
  letterSpacing: number
  /** Unitless line height (`1.5`): Figma variables can only bind pixels. */
  lineHeight: number
  textCase: 'ORIGINAL' | 'UPPER'
}

export interface FigmaShadowLayer {
  /** Variable holding the color of this layer in every scheme. */
  color: string
  offsetX: number
  offsetY: number
  blur: number
  spread: number
  inset: boolean
}

export interface FigmaEffectStyle {
  id: string
  /** Style name in Figma (`shadow/md`). */
  name: string
  description: string
  layers: FigmaShadowLayer[]
}

export interface FigmaTokens {
  collections: FigmaCollection[]
  variables: FigmaVariable[]
  textStyles: FigmaTextStyle[]
  effectStyles: FigmaEffectStyle[]
  /** Composite token (`card.shadow`) → the style it aliases (`shadow.sm`). */
  styleAliases: Record<string, string>
}
