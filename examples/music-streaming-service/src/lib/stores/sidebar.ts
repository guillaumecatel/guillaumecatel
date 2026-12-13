import { atom } from 'nanostores'

/**
 * The sidebar narrowed to icons: `AppSidebar` sets it as the member resizes
 * it, the library follows (every group unfolded, covers only). `null` until
 * the sidebar hydrates: the server's value, in its props, holds till then.
 */
export const sidebarCollapsed = atom<boolean | null>(null)
