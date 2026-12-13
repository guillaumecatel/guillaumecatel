import { Themed, useTokens } from '../Themed'
import { TokenTable, tokenVar } from '../TokenTable'
import {
  byPrefix,
  contrast,
  formatValue,
  type Token,
  themeKey,
} from '../tokens'

const GROUPS = [
  ['Backgrounds', 'color.bg.'],
  ['Surfaces', 'color.surface.'],
  ['Text', 'color.fg.'],
  ['Borders', 'color.border.'],
  ['Controls', 'color.control.'],
  ['Action', 'color.action.'],
  ['Accent', 'color.accent.'],
  ['Neutral', 'color.neutral.'],
  ['Danger', 'color.danger.'],
  ['Warning', 'color.warning.'],
  ['Success', 'color.success.'],
  ['Info', 'color.info.'],
] as const

const swatch = (token: Token) => (
  <span
    aria-hidden="true"
    className="block h-xl w-3xl rounded-element-sm border border-border"
    style={{ backgroundColor: tokenVar(token) }}
  />
)

function SemanticTables() {
  const tokens = useTokens()
  const canvas = tokens.find((t) => t.id === 'color.bg.canvas')

  const ratio = (token: Token) => {
    if (!canvas) return null
    const value = contrast(token, canvas)
    return (
      <>
        <span className="text-caption text-fg tabular-nums">
          {value.toFixed(2)}:1
        </span>
        <span className="block text-caption text-fg-muted">
          {value >= 7
            ? 'Text AAA'
            : value >= 4.5
              ? 'Text AA'
              : value >= 3
                ? 'UI / large text AA'
                : 'Decorative only'}
        </span>
      </>
    )
  }

  return (
    <div className="flex flex-col gap-2xl">
      {GROUPS.map(([caption, prefix]) => (
        <TokenTable
          key={prefix}
          caption={caption}
          tokens={byPrefix(tokens, prefix)}
          preview={swatch}
          utility={(t) => `bg-${themeKey(t.id, 'color.')}`}
          value={formatValue}
          extra={{ header: 'Contrast on canvas', cell: ratio }}
        />
      ))}
      <TokenTable
        caption="Focus and overlays"
        tokens={tokens.filter((t) =>
          ['color.focus-ring', 'color.backdrop'].includes(t.id),
        )}
        preview={swatch}
        value={formatValue}
      />
    </div>
  )
}

function PaletteRamps() {
  // `palette.<ramp>.<step>`: `palette.action.*` and `palette.accent.*`, the inks
  // of the theme, go one level deeper and show in the semantic colors.
  const tokens = byPrefix(useTokens(), 'palette.').filter(
    (t) => t.id.split('.').length === 3,
  )
  const ramps = [
    ...new Set(tokens.map((t) => t.id.split('.')[1] ?? '')),
  ].filter((ramp) => ramp && !['white', 'black'].includes(ramp))

  return (
    <div className="flex flex-col gap-lg">
      {ramps.map((ramp) => (
        <section
          key={ramp}
          className="flex flex-col gap-xs"
          aria-label={`palette.${ramp}`}
        >
          <h3 className="text-heading-xs text-fg">palette.{ramp}</h3>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(var(--ds-space-4xl),1fr))] gap-2xs">
            {byPrefix(tokens, `palette.${ramp}.`).map((token) => (
              <li
                key={token.id}
                className="flex flex-col gap-3xs"
              >
                {swatch(token)}
                <span className="text-caption text-fg tabular-nums">
                  {token.id.split('.')[2]}
                </span>
                <span className="text-caption text-fg-muted">
                  {formatValue(token)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

/** Semantic colors by role, with their contrast on the canvas. */
export const SemanticColors = () => (
  <Themed>
    <SemanticTables />
  </Themed>
)

/** Primitive palette, the source of the semantic colors. */
export const Palette = () => (
  <Themed>
    <PaletteRamps />
  </Themed>
)
