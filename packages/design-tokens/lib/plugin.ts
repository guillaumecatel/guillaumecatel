import type css from '@terrazzo/plugin-css'

/**
 * Terrazzo plugin type. `@terrazzo/parser` (which declares it) is not a direct
 * dependency, so it is derived from an official plugin.
 */
export type Plugin = ReturnType<typeof css>
