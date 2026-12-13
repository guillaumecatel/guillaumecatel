import { Themed, useTokens } from '../Themed'
import { TokenTable } from '../TokenTable'
import { formatValue } from '../tokens'

// Families of component tokens: one file per family in the design tokens.
const families = Object.keys(
  import.meta.glob(
    '../../../../../packages/design-tokens/src/components/*.tokens.json',
  ),
)
  .map((path) => path.split('/').at(-1)?.replace('.tokens.json', '') ?? path)
  .sort()

// Sources of the component styles, scanned for `--ds-<family>-` references.
const sources = import.meta.glob<string>(
  [
    '../../../../../packages/svelte/src/recipes/index.ts',
    '../../../../../packages/svelte/src/*/*/{styles,index}.ts',
  ],
  { query: '?raw', import: 'default', eager: true },
)

const files = Object.entries(sources).map(([path, source]) => ({
  name: path.split('/').at(-2) ?? path,
  source,
}))

const usedBy = (family: string) =>
  files
    .filter((file) => file.source.includes(`--ds-${family}-`))
    .map((file) => file.name)
    .sort()

function Families() {
  const tokens = useTokens()
  return (
    <div className="flex flex-col gap-2xl">
      {families.map((family) => (
        <section
          key={family}
          className="flex flex-col gap-xs"
          aria-label={family}
        >
          <h3 className="text-heading-sm text-fg">{family}</h3>
          <p className="text-body-sm text-fg-muted">
            Used by:{' '}
            {usedBy(family).map((name, index) => (
              <span key={name}>
                {index ? ', ' : ''}
                <code className="text-code-sm text-fg">{name}</code>
              </span>
            ))}
          </p>
          <TokenTable
            caption={`${family} tokens`}
            tokens={tokens.filter((t) => t.id.startsWith(`${family}.`))}
            value={formatValue}
          />
        </section>
      ))}
    </div>
  )
}

/** Every component token family, with the style files reading it. */
export const ComponentTokenFamilies = () => (
  <Themed>
    <Families />
  </Themed>
)
