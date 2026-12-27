/**
 * Synchronizes the tokens into the open file: variable collections and modes,
 * variables, text styles and effect styles.
 *
 * Everything is matched by name and updated in place, never recreated: the
 * layers bound to a variable or a style keep their binding when the plugin
 * runs again after a token change. Nothing is deleted: a variable whose token
 * was removed is reported, so a designer can rebind its layers first.
 */
import {
  type FigmaRGBA,
  type FigmaTextStyle,
  type FigmaTokens,
  type FigmaValue,
  figmaTokens,
} from '@guillaumecatel/design-tokens/figma'

import { fontIndex, styleForWeight } from './lib/fonts'
import { migrateCollections } from './lib/migrate'
import { scopesOf } from './lib/scopes'

/** Collection of the primitives: hidden from the pickers. */
const PRIMITIVES = 'Primitives'

/** Family used when a token's family is not installed. */
const FALLBACK_FAMILY = 'Inter'

export interface Library {
  collection(name: string): VariableCollection
  /** Mode ID of a context (`Scheme`, `dark`). */
  mode(collection: string, mode: string): string | undefined
  variable(id: string): Variable
  /** Text style of a typography token (`typography.action.md`). */
  textStyle(id: string): TextStyle
  /** Effect style of a shadow token, aliases included (`card.shadow`). */
  effectStyle(id: string): EffectStyle
  /** Modes Figma refused (`Scheme/dark`): the plan limits the modes. */
  refusedModes: string[]
  warnings: string[]
}

const key = (collectionId: string, name: string) => `${collectionId}/${name}`

async function syncCollections(tokens: FigmaTokens, refusedModes: string[]) {
  const existing = await figma.variables.getLocalVariableCollectionsAsync()
  migrateCollections(existing)
  const collections = new Map<string, VariableCollection>()
  const modes = new Map<string, string>()

  for (const spec of tokens.collections) {
    const collection =
      existing.find((c) => c.name === spec.name) ??
      figma.variables.createVariableCollection(spec.name)
    collections.set(spec.name, collection)

    spec.modes.forEach((name, index) => {
      let mode = collection.modes.find((m) => m.name === name)
      // A new collection comes with "Mode 1": it becomes the default mode.
      const untouched = collection.modes[index]
      if (!mode && untouched && !spec.modes.includes(untouched.name)) {
        collection.renameMode(untouched.modeId, name)
        mode = { modeId: untouched.modeId, name }
      }
      if (!mode) {
        try {
          mode = { modeId: collection.addMode(name), name }
        } catch {
          refusedModes.push(`${spec.name}/${name}`)
          return
        }
      }
      modes.set(`${spec.name}/${name}`, mode.modeId)
    })
  }
  return { collections, modes }
}

function figmaColor({ r, g, b, a }: FigmaRGBA): RGBA {
  return { r, g, b, a }
}

/** A value of a token as Figma takes it: an alias needs its target made. */
function toFigma(
  value: FigmaValue,
  variables: Map<string, Variable>,
): VariableValue | undefined {
  switch (value.type) {
    case 'ALIAS': {
      const target = variables.get(value.id)
      return target ? figma.variables.createVariableAlias(target) : undefined
    }
    case 'COLOR':
      return figmaColor(value.value)
    default:
      return value.value
  }
}

/** The value of a variable in each mode of its collection. */
function setValues(
  variable: Variable,
  spec: FigmaTokens['variables'][number],
  {
    variables,
    modes,
    warnings,
  }: {
    variables: Map<string, Variable>
    modes: Map<string, string>
    warnings: string[]
  },
) {
  for (const [mode, value] of Object.entries(spec.values)) {
    const modeId = modes.get(`${spec.collection}/${mode}`)
    const figmaValue = toFigma(value, variables)
    if (!modeId || figmaValue === undefined) continue
    try {
      variable.setValueForMode(modeId, figmaValue)
    } catch (error) {
      // A text of the file uses a font this computer does not have.
      if (!String(error).includes('unloaded font')) throw error
      warnings.push(
        `${spec.name} (${mode}): not updated, a font of the file is missing (${error}). Install it, restart Figma, then run the plugin again.`,
      )
    }
  }
}

const isText = (value: unknown): value is string => typeof value === 'string'

/**
 * Loads every style of the families the file uses and of those the tokens
 * bring. The text styles of a previous run are bound to the variables: a new
 * family, weight or size draws their text again at once, which Figma refuses
 * when a font, the one before or the one after, is not loaded.
 */
async function loadFamilies(
  tokens: FigmaTokens,
  variables: Map<string, Variable>,
  fonts: Map<string, string[]>,
) {
  const textStyles = await figma.getLocalTextStylesAsync()
  // A text that is no family has no font listed: nothing is loaded for it.
  const families = new Set([
    ...textStyles.map((style) => style.fontName.family),
    ...[...variables.values()].flatMap((v) => Object.values(v.valuesByMode)),
    ...tokens.variables.flatMap((spec) =>
      Object.values(spec.values).map((v) => v.type === 'STRING' && v.value),
    ),
  ])
  await Promise.all(
    [...families]
      .filter(isText)
      .flatMap((family) =>
        (fonts.get(family) ?? []).map((style) => tryLoad({ family, style })),
      ),
  )
}

async function syncVariables(
  tokens: FigmaTokens,
  collections: Map<string, VariableCollection>,
  modes: Map<string, string>,
  fonts: Map<string, string[]>,
  warnings: string[],
) {
  const existing = await figma.variables.getLocalVariablesAsync()
  const byKey = new Map(
    existing.map((v) => [key(v.variableCollectionId, v.name), v]),
  )
  const variables = new Map<string, Variable>()

  // First pass: create every variable, so the aliases have a target.
  for (const spec of tokens.variables) {
    const collection = collections.get(spec.collection)
    if (!collection) continue
    let variable = byKey.get(key(collection.id, spec.name))
    if (variable && variable.resolvedType !== spec.type) {
      warnings.push(
        `${spec.name}: its type changed (${variable.resolvedType} → ${spec.type}). Delete the variable and run the plugin again.`,
      )
      continue
    }
    variable ??= figma.variables.createVariable(
      spec.name,
      collection,
      spec.type,
    )
    variable.description = spec.description
    variable.scopes = scopesOf(spec, spec.collection === PRIMITIVES)
    if (spec.cssVariable) {
      variable.setVariableCodeSyntax('WEB', `var(${spec.cssVariable})`)
    }
    variables.set(spec.id, variable)
    byKey.delete(key(collection.id, spec.name))
  }

  // Second pass: values, aliases included.
  await loadFamilies(tokens, variables, fonts)
  for (const spec of tokens.variables) {
    const variable = variables.get(spec.id)
    if (variable) setValues(variable, spec, { variables, modes, warnings })
  }

  const managed = new Set(collections.values())
  const stale = [...byKey.values()].filter((v) =>
    [...managed].some((c) => c.id === v.variableCollectionId),
  )
  const collectionName = (v: Variable) =>
    [...managed].find((c) => c.id === v.variableCollectionId)?.name
  if (stale.length > 0) {
    warnings.push(
      `${stale.length} variable(s) no longer match a token: ${stale
        .map((v) => `${collectionName(v)}/${v.name}`)
        .slice(0, 10)
        .join(', ')}${stale.length > 10 ? '…' : ''}`,
    )
  }
  return variables
}

async function tryLoad(font: FontName): Promise<boolean> {
  try {
    await figma.loadFontAsync(font)
    return true
  } catch {
    return false
  }
}

/**
 * Loads the font of a text style. `bindable` tells whether Figma can load the
 * family and weight it resolves from the variables: only then are they bound.
 *
 * Figma may list a font it cannot load, such as a static font whose legacy
 * name tables give each weight its own family ("Geist Medium"): the legacy
 * family is tried next, then the fallback family.
 */
async function loadFont(
  spec: FigmaTextStyle,
  fonts: Map<string, string[]>,
  warnings: string[],
): Promise<{ font: FontName; bindable: boolean }> {
  const family = spec.fontFamily.value
  const weight = spec.fontWeight.value
  const style = styleForWeight(weight, fonts.get(family) ?? [])
  if (style && (await tryLoad({ family, style }))) {
    return { font: { family, style }, bindable: true }
  }

  const legacyFamily = `${family} ${style ?? ''}`.trim()
  const legacyStyle = styleForWeight(400, fonts.get(legacyFamily) ?? [])
  const fallbackStyle =
    styleForWeight(weight, fonts.get(FALLBACK_FAMILY) ?? []) ?? 'Regular'
  const candidates: FontName[] = [
    ...(legacyStyle ? [{ family: legacyFamily, style: legacyStyle }] : []),
    { family: FALLBACK_FAMILY, style: fallbackStyle },
  ]
  for (const font of candidates) {
    if (await tryLoad(font)) {
      warnings.push(
        `${spec.name}: Figma cannot load "${family}" ${style ?? `(weight ${weight})`}, ${font.family} ${font.style} is used and its family and weight are not bound. Install the font files of packages/fonts, then restart Figma.`,
      )
      return { font, bindable: false }
    }
  }
  throw new Error(`${spec.name}: no font could be loaded for "${family}"`)
}

async function syncTextStyles(
  tokens: FigmaTokens,
  variables: Map<string, Variable>,
  fonts: Map<string, string[]>,
  warnings: string[],
) {
  const existing = await figma.getLocalTextStylesAsync()
  const styles = new Map<string, TextStyle>()
  const bind = (
    style: TextStyle,
    field: VariableBindableTextField,
    id: string | undefined,
  ) => {
    const variable = id ? variables.get(id) : undefined
    if (!variable) return
    try {
      style.setBoundVariable(field, variable)
    } catch (error) {
      warnings.push(`${style.name}: ${field} could not be bound (${error}).`)
    }
  }

  for (const spec of tokens.textStyles) {
    const style =
      existing.find((s) => s.name === spec.name) ?? figma.createTextStyle()
    const { font, bindable } = await loadFont(spec, fonts, warnings)
    style.name = spec.name
    style.description = spec.description
    style.fontName = font
    style.fontSize = spec.fontSize.value
    style.lineHeight = { unit: 'PERCENT', value: spec.lineHeight * 100 }
    // Files made before the letter spacing was in `em` have it bound.
    style.setBoundVariable('letterSpacing', null)
    style.letterSpacing = { unit: 'PERCENT', value: spec.letterSpacing * 100 }
    style.textCase = spec.textCase
    bind(style, 'fontSize', spec.fontSize.variable)
    if (bindable) {
      bind(style, 'fontFamily', spec.fontFamily.variable)
      bind(style, 'fontWeight', spec.fontWeight.variable)
      // A bound weight may select another style of the family: if Figma
      // cannot load it, the style keeps the font loaded above, unbound.
      if (!(await tryLoad(style.fontName))) {
        warnings.push(
          `${spec.name}: Figma cannot load ${style.fontName.family} ${style.fontName.style}; its family and weight are not bound.`,
        )
        style.setBoundVariable('fontFamily', null)
        style.setBoundVariable('fontWeight', null)
        style.fontName = font
      }
    }
    styles.set(spec.id, style)
  }
  return styles
}

async function syncEffectStyles(
  tokens: FigmaTokens,
  variables: Map<string, Variable>,
) {
  const existing = await figma.getLocalEffectStylesAsync()
  const styles = new Map<string, EffectStyle>()

  for (const spec of tokens.effectStyles) {
    const style =
      existing.find((s) => s.name === spec.name) ?? figma.createEffectStyle()
    style.name = spec.name
    style.description = spec.description
    style.effects = spec.layers.map((layer) => {
      const effect: DropShadowEffect | InnerShadowEffect = {
        type: layer.inset ? 'INNER_SHADOW' : 'DROP_SHADOW',
        color: { r: 0, g: 0, b: 0, a: 0.1 },
        offset: { x: layer.offsetX, y: layer.offsetY },
        radius: layer.blur,
        spread: layer.spread,
        visible: true,
        blendMode: 'NORMAL',
        ...(layer.inset ? {} : { showShadowBehindNode: false }),
      } as DropShadowEffect | InnerShadowEffect
      const variable = variables.get(layer.color)
      return variable
        ? figma.variables.setBoundVariableForEffect(effect, 'color', variable)
        : effect
    })
    styles.set(spec.id, style)
  }
  return styles
}

export async function syncTokens(
  tokens: FigmaTokens = figmaTokens,
): Promise<Library> {
  const warnings: string[] = []
  const refusedModes: string[] = []
  const { collections, modes } = await syncCollections(tokens, refusedModes)
  const fonts = fontIndex(await figma.listAvailableFontsAsync())
  const variables = await syncVariables(
    tokens,
    collections,
    modes,
    fonts,
    warnings,
  )
  const textStyles = await syncTextStyles(tokens, variables, fonts, warnings)
  const effectStyles = await syncEffectStyles(tokens, variables)

  const resolveStyle = (id: string) => {
    let current = id
    const seen = new Set<string>()
    while (tokens.styleAliases[current] && !seen.has(current)) {
      seen.add(current)
      current = tokens.styleAliases[current] ?? current
    }
    return current
  }
  const get = <T>(map: Map<string, T>, id: string, kind: string): T => {
    const value = map.get(id)
    if (!value) throw new Error(`Unknown ${kind}: ${id}`)
    return value
  }

  return {
    collection: (name) => get(collections, name, 'collection'),
    mode: (collection, mode) => modes.get(`${collection}/${mode}`),
    variable: (id) => get(variables, id, 'variable'),
    textStyle: (id) => get(textStyles, resolveStyle(id), 'text style'),
    effectStyle: (id) => get(effectStyles, resolveStyle(id), 'effect style'),
    refusedModes,
    warnings,
  }
}
