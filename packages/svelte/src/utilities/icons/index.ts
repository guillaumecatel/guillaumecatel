/**
 * Icons of the assembled components (`SelectField`, `CheckboxField`…), given
 * once by the application: the library imports no icon set.
 *
 *   <Icons.Provider>
 *     {#snippet expand()}<ChevronDownIcon />{/snippet}
 *     {#snippet check()}<CheckIcon />{/snippet}
 *     …
 *   </Icons.Provider>
 */
import type { ComponentProps } from 'svelte'

import type Provider from './Provider.svelte'

export { type Icons, useIcons } from './context'
export { default as Provider } from './Provider.svelte'

export type ProviderProps = ComponentProps<typeof Provider>
