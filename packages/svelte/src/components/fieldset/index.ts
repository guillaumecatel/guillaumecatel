import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type ErrorText from './ErrorText.svelte'
import type HelperText from './HelperText.svelte'
import type Legend from './Legend.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'

export { useFieldset } from '@ark-ui/svelte/fieldset'

export { default as Context } from './Context.svelte'
export { default as ErrorText } from './ErrorText.svelte'
export { default as HelperText } from './HelperText.svelte'
export { default as Legend } from './Legend.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type ErrorTextProps = ComponentProps<typeof ErrorText>
export type HelperTextProps = ComponentProps<typeof HelperText>
export type LegendProps = ComponentProps<typeof Legend>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
