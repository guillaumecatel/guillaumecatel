import { getContext, hasContext, type Snippet, setContext } from 'svelte'

/**
 * Icons the assembled components draw. Each is a snippet holding one `<svg>`,
 * sized by the part around it.
 */
export interface Icons {
  /** Leads back to the screen before; mirrored from right to left. */
  back?: Snippet
  /** Opens a list: the chevron of a select. */
  expand?: Snippet
  /** Marks what is chosen: an option of a list, a checkbox. */
  check?: Snippet
  /** Adds one step to a number. */
  increment?: Snippet
  /** Takes one step from a number. */
  decrement?: Snippet
}

const KEY = Symbol('icons')

export function setIcons(icons: Icons): void {
  setContext(KEY, icons)
}

/** The icons of the closest `Icons.Provider`, or none. */
export function useIcons(): Icons {
  return hasContext(KEY) ? getContext<Icons>(KEY) : {}
}
