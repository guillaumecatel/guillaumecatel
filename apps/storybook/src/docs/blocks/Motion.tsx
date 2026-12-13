import { Themed, useTokens } from '../Themed'
import { TokenTable, tokenVar } from '../TokenTable'
import { byPrefix, formatValue, type Token } from '../tokens'

const track = 'group block h-sm w-4xl rounded-full bg-control-track'
const dot =
  'block size-sm rounded-full bg-accent-solid transition-[translate] group-hover:translate-x-[calc(var(--ds-space-4xl)-var(--ds-space-sm))]'

const duration = (token: Token) => (
  <span
    aria-hidden="true"
    className={track}
  >
    <span
      className={`${dot} ease-standard`}
      style={{ transitionDuration: tokenVar(token) }}
    />
  </span>
)

const easing = (token: Token) => (
  <span
    aria-hidden="true"
    className={track}
  >
    <span
      className={`${dot} duration-(--ds-duration-slow)`}
      style={{ transitionTimingFunction: tokenVar(token) }}
    />
  </span>
)

function Tables() {
  const tokens = useTokens()
  return (
    <div className="flex flex-col gap-2xl">
      <TokenTable
        caption="Durations"
        tokens={byPrefix(tokens, 'duration.')}
        preview={duration}
        utility={(t) => `duration-(--ds-${t.id.replace('.', '-')})`}
        value={formatValue}
      />
      <TokenTable
        caption="Easings"
        tokens={byPrefix(tokens, 'easing.')}
        preview={easing}
        utility={(t) => `ease-${t.id.split('.')[1]}`}
        value={formatValue}
      />
    </div>
  )
}

/** Durations and easings; hover a row to play its sample. */
export const MotionTokens = () => (
  <Themed>
    <Tables />
  </Themed>
)
