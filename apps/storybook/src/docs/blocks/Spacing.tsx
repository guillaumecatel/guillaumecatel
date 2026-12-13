import { Themed, useTokens } from '../Themed'
import { TokenTable, tokenVar } from '../TokenTable'
import { byPrefix, formatValue, type Token } from '../tokens'

const bar = (token: Token) => (
  <span
    aria-hidden="true"
    className="block h-sm rounded-element-sm bg-accent-solid"
    style={{ width: tokenVar(token) }}
  />
)

function Tables() {
  const tokens = useTokens()
  return (
    <div className="flex flex-col gap-2xl">
      <TokenTable
        caption="Spacing"
        tokens={byPrefix(tokens, 'space.')}
        preview={bar}
        utility={(t) =>
          t.id === 'space.none' ? 'p-0' : `p-${t.id.split('.')[1]}`
        }
        value={formatValue}
      />
      <TokenTable
        caption="Sizes"
        tokens={byPrefix(tokens, 'size.')}
        preview={bar}
        utility={(t) =>
          `size-${t.id.replace('size.', '').replaceAll('.', '-')}`
        }
        value={formatValue}
      />
      <TokenTable
        caption="Controls (density)"
        tokens={byPrefix(tokens, 'control.').filter(
          (t) => t.$type === 'dimension',
        )}
        preview={bar}
        value={formatValue}
      />
      <TokenTable
        caption="Surface insets (density)"
        tokens={byPrefix(tokens, 'inset.')}
        preview={bar}
        utility={(t) => `p-${t.id.replace('.', '-')}`}
        value={formatValue}
      />
      <TokenTable
        caption="Layout widths"
        tokens={byPrefix(tokens, 'layout-width.')}
        utility={(t) => `max-w-layout-${t.id.split('.')[1]}`}
        value={formatValue}
      />
      <TokenTable
        caption="Breakpoints"
        tokens={byPrefix(tokens, 'breakpoint.')}
        utility={(t) => `${t.id.split('.')[1]}:`}
        value={formatValue}
      />
    </div>
  )
}

/** Spacing, size, density and layout scales. */
export const SpacingScales = () => (
  <Themed>
    <Tables />
  </Themed>
)
