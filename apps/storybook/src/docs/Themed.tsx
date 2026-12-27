import { Unstyled } from '@storybook/addon-docs/blocks'
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { modifiers, schemes } from '@guillaumecatel/design-tokens/modifiers'

import { type Token, tokensFor } from './tokens'

/**
 * Docs blocks of the Foundations pages (MDX, rendered with React). They follow
 * the toolbar like the stories: the preview sets the modifiers as data
 * attributes on <html>, and the layout global as `data-docs-layout`.
 */
type Globals = Record<string, string | undefined>

const LAYOUT_ATTRIBUTE = 'data-docs-layout'

const readGlobals = (): Globals => {
  const root = document.documentElement
  return {
    ...Object.fromEntries(
      modifiers.map(({ name, attribute }) => [
        name,
        root.getAttribute(attribute) ?? undefined,
      ]),
    ),
    layout: root.getAttribute(LAYOUT_ATTRIBUTE) ?? 'single',
  }
}

/** Toolbar globals, kept in sync with the attributes of <html>. */
function useGlobals(): Globals {
  const [globals, setGlobals] = useState(readGlobals)
  useEffect(() => {
    const observer = new MutationObserver(() => setGlobals(readGlobals()))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [
        ...modifiers.map(({ attribute }) => attribute),
        LAYOUT_ATTRIBUTE,
      ],
    })
    return () => observer.disconnect()
  }, [])
  return globals
}

const GlobalsContext = createContext<Globals>({})

/** Resolved tokens of the theme and mode the block is rendered in. */
export function useTokens(): Token[] {
  const globals = useContext(GlobalsContext)
  return useMemo(() => tokensFor(globals), [globals])
}

/**
 * Renders its content once, or once per mode and contrast when the toolbar
 * layout is "All modes side by side". The columns wrap on narrow screens.
 * `Unstyled` keeps the MDX typography (tables, code, headings) out of the
 * blocks, which are styled with the design tokens.
 */
export function Themed({ children }: { children: ReactNode }) {
  const globals = useGlobals()

  if (globals.layout !== 'schemes') {
    return (
      <Unstyled>
        <GlobalsContext.Provider value={globals}>
          <div className="text-fg">{children}</div>
        </GlobalsContext.Provider>
      </Unstyled>
    )
  }

  return (
    <Unstyled>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--ds-layout-width-xs)),1fr))] gap-lg">
        {schemes.map(({ name, mode, contrast }) => (
          <GlobalsContext.Provider
            key={name}
            value={{ ...globals, mode, contrast }}
          >
            <section
              data-mode={mode}
              data-contrast={contrast}
              aria-label={`${mode}, ${contrast} contrast`}
              className="flex min-w-0 flex-col gap-md rounded-surface border border-border bg-bg-canvas p-lg text-fg"
            >
              <p className="text-caption text-fg-muted">
                {mode}, {contrast} contrast
              </p>
              {children}
            </section>
          </GlobalsContext.Provider>
        ))}
      </div>
    </Unstyled>
  )
}
