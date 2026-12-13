import { Themed, useTokens } from '../Themed'
import { tokenVar } from '../TokenTable'
import { byPrefix, cssVar, formatValue } from '../tokens'

interface Typography {
  fontFamily: string[]
  fontSize: { value: number; unit: string }
  fontWeight: number
  lineHeight: number
}

const SCALES = [
  'font-family.',
  'font-size.',
  'font-weight.',
  'line-height.',
  'letter-spacing.',
]

function StyleList() {
  const styles = byPrefix(useTokens(), 'typography.')
  return (
    <ul className="@container flex flex-col divide-y divide-border">
      {styles.map((token) => {
        const value = token.$value as Typography
        const name = token.id.replace('typography.', '').replaceAll('.', '-')
        return (
          <li
            key={token.id}
            className="grid gap-xs py-md @min-[40rem]:grid-cols-[16rem_1fr]"
          >
            <div className="flex flex-col gap-3xs">
              <code className="text-code-sm text-accent-fg">text-{name}</code>
              <span className="text-caption text-fg-muted">
                {value.fontSize.value * 16}px · {value.fontWeight} ·{' '}
                {value.lineHeight} · {value.fontFamily[0]}
              </span>
              {token.$description && (
                <span className="text-caption text-fg-muted">
                  {token.$description}
                </span>
              )}
            </div>
            <p
              className="text-fg"
              style={{
                font: tokenVar(token),
                letterSpacing: `var(${cssVar(token.id)}-letter-spacing)`,
              }}
            >
              The quick brown fox jumps over the lazy dog
            </p>
          </li>
        )
      })}
    </ul>
  )
}

function ScaleList() {
  const tokens = useTokens()
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-xl gap-y-xs text-body-sm">
      {SCALES.flatMap((prefix) =>
        byPrefix(tokens, prefix).map((token) => (
          <div
            key={token.id}
            className="contents"
          >
            <dt>
              <code className="text-code-sm text-fg">{token.id}</code>
            </dt>
            <dd className="text-fg-muted">{formatValue(token)}</dd>
          </div>
        )),
      )}
    </dl>
  )
}

/** Composite text styles, with a sample of each. */
export const TextStyles = () => (
  <Themed>
    <StyleList />
  </Themed>
)

/** Primitive font scales the text styles are made of. */
export const TypeScales = () => (
  <Themed>
    <ScaleList />
  </Themed>
)
