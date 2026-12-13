import type { ComponentProps } from 'svelte'

import type Arrow from './Arrow.svelte'
import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Indicator from './Indicator.svelte'
import type Item from './Item.svelte'
import type ItemIndicator from './ItemIndicator.svelte'
import type Link from './Link.svelte'
import type List from './List.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Trigger from './Trigger.svelte'
import type Viewport from './Viewport.svelte'
import type ViewportPositioner from './ViewportPositioner.svelte'

export { useNavigationMenu } from '@ark-ui/svelte/navigation-menu'

export { default as Arrow } from './Arrow.svelte'
export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemIndicator } from './ItemIndicator.svelte'
export { default as Link } from './Link.svelte'
export { default as List } from './List.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Trigger } from './Trigger.svelte'
export { default as Viewport } from './Viewport.svelte'
export { default as ViewportPositioner } from './ViewportPositioner.svelte'

export type ArrowProps = ComponentProps<typeof Arrow>
export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type ItemProps = ComponentProps<typeof Item>
export type ItemIndicatorProps = ComponentProps<typeof ItemIndicator>
export type LinkProps = ComponentProps<typeof Link>
export type ListProps = ComponentProps<typeof List>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TriggerProps = ComponentProps<typeof Trigger>
export type ViewportProps = ComponentProps<typeof Viewport>
export type ViewportPositionerProps = ComponentProps<typeof ViewportPositioner>
