/**
 * The width of the sidebar, as the member left it (its toggle, its resize
 * handle), kept for the session in a cookie (`sidebar`): the server renders
 * every page with it, so the sidebar keeps its width from page to page.
 */
export const SIDEBAR_COOKIE = 'sidebar'

/** In rem, as `Shell.Sidebar` takes them (its defaults, its token's width). */
export const SIDEBAR = {
  /** `shell.sidebar-width`: `layout.width.xs`. */
  default: 20,
  min: 16,
  max: 32,
  /** Icons only. */
  collapsed: 5.5,
} as const

export interface SidebarState {
  /** Its width. */
  size: number
  /** The width a collapsed sidebar opens back to: its last one. */
  expanded: number
}

export const DEFAULT_SIDEBAR: SidebarState = {
  size: SIDEBAR.default,
  expanded: SIDEBAR.default,
}

const clampExpanded = (value: number) =>
  Math.min(SIDEBAR.max, Math.max(SIDEBAR.min, value))

export const isCollapsed = (state: SidebarState) =>
  state.size <= SIDEBAR.collapsed

/** `size,expanded`, in rem; anything else is the default. */
export const parseSidebar = (value: string | undefined): SidebarState => {
  const [size, expanded] = (value ?? '').split(',').map(Number)
  if (!Number.isFinite(size) || !Number.isFinite(expanded)) {
    return DEFAULT_SIDEBAR
  }
  const open = clampExpanded(expanded as number)
  return {
    size:
      (size as number) <= SIDEBAR.collapsed
        ? SIDEBAR.collapsed
        : clampExpanded(size as number),
    expanded: open,
  }
}

export const serializeSidebar = ({ size, expanded }: SidebarState) =>
  `${size},${expanded}`

export const readSidebar = (cookies: {
  get(name: string): { value: string } | undefined
}) => parseSidebar(cookies.get(SIDEBAR_COOKIE)?.value)

/** Resized to `size`: an open width becomes the one to open back to. */
export const resized = (state: SidebarState, size: number): SidebarState => ({
  size,
  expanded: size > SIDEBAR.collapsed ? size : state.expanded,
})

/** Collapses an open sidebar, opens a collapsed one to its last width. */
export const toggled = (state: SidebarState): SidebarState =>
  isCollapsed(state)
    ? { size: state.expanded, expanded: state.expanded }
    : { size: SIDEBAR.collapsed, expanded: state.size }

/** The groups of the library, in the sidebar, in their order. */
export const LIBRARY_SECTIONS = ['playlist', 'album', 'artist'] as const

export type LibrarySection = (typeof LIBRARY_SECTIONS)[number]

/** The groups the member folded, kept for the session too. */
export const FOLDED_COOKIE = 'library-folded'

const isSection = (value: string): value is LibrarySection =>
  (LIBRARY_SECTIONS as readonly string[]).includes(value)

/** `album,artist`: unknown groups are dropped. */
export const parseFolded = (value: string | undefined): LibrarySection[] =>
  [...new Set((value ?? '').split(','))].filter(isSection)

export const serializeFolded = (folded: readonly LibrarySection[]) =>
  folded.join(',')

export const readFolded = (cookies: {
  get(name: string): { value: string } | undefined
}) => parseFolded(cookies.get(FOLDED_COOKIE)?.value)
