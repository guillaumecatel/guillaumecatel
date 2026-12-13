import type { ComponentProps } from 'svelte'

import type CompletedContent from './CompletedContent.svelte'
import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Indicator from './Indicator.svelte'
import type Item from './Item.svelte'
import type ItemContext from './ItemContext.svelte'
import type List from './List.svelte'
import type NextTrigger from './NextTrigger.svelte'
import type PrevTrigger from './PrevTrigger.svelte'
import type Progress from './Progress.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Separator from './Separator.svelte'
import type Trigger from './Trigger.svelte'

export { useSteps } from '@ark-ui/svelte/steps'

export { default as CompletedContent } from './CompletedContent.svelte'
export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemContext } from './ItemContext.svelte'
export { default as List } from './List.svelte'
export { default as NextTrigger } from './NextTrigger.svelte'
export { default as PrevTrigger } from './PrevTrigger.svelte'
export { default as Progress } from './Progress.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Separator } from './Separator.svelte'
export { default as Trigger } from './Trigger.svelte'

export type CompletedContentProps = ComponentProps<typeof CompletedContent>
export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type ItemProps = ComponentProps<typeof Item>
export type ItemContextProps = ComponentProps<typeof ItemContext>
export type ListProps = ComponentProps<typeof List>
export type NextTriggerProps = ComponentProps<typeof NextTrigger>
export type PrevTriggerProps = ComponentProps<typeof PrevTrigger>
export type ProgressProps = ComponentProps<typeof Progress>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type SeparatorProps = ComponentProps<typeof Separator>
export type TriggerProps = ComponentProps<typeof Trigger>
