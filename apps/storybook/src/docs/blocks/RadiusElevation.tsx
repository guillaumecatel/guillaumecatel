import { Themed, useTokens } from '../Themed'
import { TokenTable, tokenVar } from '../TokenTable'
import { byPrefix, formatValue, type Token } from '../tokens'

const radius = (token: Token) => (
  <span
    aria-hidden="true"
    className="block size-2xl border-(length:--ds-border-width-md) border-accent-solid bg-accent-subtle"
    style={{ borderRadius: tokenVar(token) }}
  />
)

const shadow = (token: Token) => (
  <span
    aria-hidden="true"
    className="block h-2xl w-4xl rounded-surface bg-surface-raised"
    style={{ boxShadow: tokenVar(token) }}
  />
)

function Tables() {
  const tokens = useTokens()
  return (
    <div className="flex flex-col gap-2xl">
      <TokenTable
        caption="Corners by role"
        tokens={tokens.filter((t) =>
          /^((control|surface|element)\.radius(-sm)?|radius\.full)$/.test(t.id),
        )}
        preview={radius}
        utility={(t) => `rounded-${t.id.replace(/\.?radius\.?/, '')}`}
        value={formatValue}
      />
      <TokenTable
        caption="Radius scale of the theme"
        tokens={byPrefix(tokens, 'radius.')}
        preview={radius}
        utility={(t) => `rounded-${t.id.split('.')[1]}`}
        value={formatValue}
      />
      <TokenTable
        caption="Shadows"
        tokens={byPrefix(tokens, 'shadow.')}
        preview={shadow}
        utility={(t) => `shadow-${t.id.split('.')[1]}`}
        value={() => 'composite'}
      />
      <TokenTable
        caption="Layers (z-index)"
        tokens={byPrefix(tokens, 'z.')}
        utility={(t) => `z-(--ds-${t.id.replace('.', '-')})`}
        value={formatValue}
      />
      <TokenTable
        caption="Borders and focus"
        tokens={[
          ...byPrefix(tokens, 'border-width.'),
          ...byPrefix(tokens, 'focus-ring.'),
        ]}
        value={formatValue}
      />
    </div>
  )
}

/** Radii, shadows, layers and borders. */
export const RadiusElevationTokens = () => (
  <Themed>
    <Tables />
  </Themed>
)
